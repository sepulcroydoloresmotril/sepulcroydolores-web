import {
  hasValidTreasurySession,
  isSameOriginPost,
  isSafeDonationReference,
  parseCalendarYear,
  parseCertificateDonor,
  readJsonRecord,
} from "@/lib/donations/certificates";
import {
  linkDonationDonor,
  listAnnualDonations,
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

  const input = await readJsonRecord(request, 8_192);
  const year = parseCalendarYear(
    typeof input?.year === "number" ? String(input.year) : input?.year,
  );
  const reference = input?.reference;
  const donor = parseCertificateDonor(input?.donor);
  if (
    year === null ||
    !isSafeDonationReference(reference) ||
    !donor
  ) {
    return jsonResponse({ error: "Revisa el ejercicio y los datos del donante." }, 400);
  }

  try {
    const data = await listAnnualDonations(year);
    if (!data.unidentified.some((donation) => donation.reference === reference)) {
      return jsonResponse(
        { error: "La referencia no figura como donativo pendiente en este ejercicio." },
        404,
      );
    }
    await linkDonationDonor({ reference, donor });
    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse(
      { error: "No se pudo asociar el donativo." },
      409,
    );
  }
}
