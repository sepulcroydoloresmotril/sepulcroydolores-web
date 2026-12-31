import {
  cleanDonorField,
  hasValidTreasurySession,
  isSameOriginPost,
  isValidDonationDate,
  parseCertificateDonor,
  parseDonationAmountToCents,
  readJsonRecord,
} from "@/lib/donations/certificates";
import { addManualDonation } from "@/lib/donations/store";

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
  const reference = cleanDonorField(input?.reference, 96);
  const date = input?.date;
  const purpose = input?.purpose;
  const donor = parseCertificateDonor(input?.donor);
  const amount = parseDonationAmountToCents(input?.amount);
  if (
    !isValidDonationDate(date) ||
    (purpose !== "manto" && purpose !== "general") ||
    !reference ||
    !/^[\w][\w ./-]{0,95}$/u.test(reference) ||
    !donor ||
    amount === null
  ) {
    return jsonResponse(
      { error: "Revisa la fecha, el importe y los datos del donante." },
      400,
    );
  }

  try {
    await addManualDonation({
      reference,
      date,
      purpose,
      amount,
      donor,
    });
    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse(
      { error: "No se pudo registrar el donativo." },
      409,
    );
  }
}
