import {
  generateDonationCertificatePdf,
  hasValidTreasurySession,
  isSameOriginPost,
  isSafeRecipientId,
  isTreasuryLiveEmailEnabled,
  MissingCertificateAddressError,
  parseCalendarYear,
  readJsonRecord,
  UnsupportedCertificateTextError,
} from "@/lib/donations/certificates";
import {
  listAnnualDonations,
  recordCertificateDelivery,
} from "@/lib/donations/store";

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  if (!isSameOriginPost(request)) {
    return jsonResponse({ error: "Solicitud no permitida." }, 403);
  }
  if (!hasValidTreasurySession(request)) {
    return jsonResponse({ error: "Se requiere una sesión de Tesorería." }, 401);
  }

  const input = await readJsonRecord(request, 4_096);
  const year = parseCalendarYear(
    typeof input?.year === "number" ? String(input.year) : input?.year,
  );
  const recipientId = input?.recipientId;
  const expectedVersion = input?.expectedVersion;
  if (
    year === null ||
    !isSafeRecipientId(recipientId) ||
    typeof expectedVersion !== "string" ||
    expectedVersion.length === 0 ||
    expectedVersion.length > 256
  ) {
    return jsonResponse({ error: "Año o destinatario no válido." }, 400);
  }

  const storeWouldSendEmail =
    process.env.DONATIONS_STRIPE_MODE === "live" &&
    process.env.DONATIONS_EMAIL_MODE === "email";
  if (storeWouldSendEmail && !isTreasuryLiveEmailEnabled()) {
    return jsonResponse(
      { error: "El envío real de certificados no está autorizado en este entorno." },
      403,
    );
  }

  try {
    const data = await listAnnualDonations(year);
    const recipient = data.recipients.find((row) => row.id === recipientId);
    if (!recipient || recipient.total <= 0) {
      return jsonResponse({ error: "No se encontró un donativo certificable." }, 404);
    }
    if (recipient.version !== expectedVersion) {
      return jsonResponse(
        {
          code: "certificate_changed",
          error: "Los datos cambiaron. Actualiza la página e inténtalo de nuevo.",
        },
        409,
      );
    }
    if (recipient.sentAt) {
      return jsonResponse(
        { status: "already-sent", deliveryMode: recipient.deliveryMode },
        200,
      );
    }
    const pdf = await generateDonationCertificatePdf(recipient, year);
    const status = await recordCertificateDelivery({
      year,
      recipientId,
      pdf,
      expectedVersion,
    });
    if (status === "already-sent") {
      const current = await listAnnualDonations(year);
      const sent = current.recipients.find((row) => row.id === recipientId);
      return jsonResponse(
        { status: "already-sent", deliveryMode: sent?.deliveryMode ?? null },
        200,
      );
    }
    return jsonResponse({ status });
  } catch (error) {
    if (error instanceof MissingCertificateAddressError) {
      return jsonResponse({ error: "Completa la dirección fiscal del donante antes de enviar el certificado." }, 422);
    }
    if (error instanceof UnsupportedCertificateTextError) {
      return jsonResponse(
        {
          code: "unsupported_text",
          error:
            "El nombre, NIF/NIE o los datos fiscales contienen caracteres no compatibles con la plantilla PDF. Corrige el dato antes de enviar.",
        },
        422,
      );
    }
    if (error instanceof Error && error.message === "certificate_changed") {
      return jsonResponse(
        {
          code: "certificate_changed",
          error: "Los datos cambiaron. Actualiza la página e inténtalo de nuevo.",
        },
        409,
      );
    }
    return jsonResponse(
      { error: "No se pudo registrar la entrega. Inténtalo de nuevo." },
      503,
    );
  }
}
