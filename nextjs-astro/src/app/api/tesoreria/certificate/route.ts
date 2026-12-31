import {
  generateDonationCertificatePdf,
  hasValidTreasurySession,
  isSafeRecipientId,
  MissingCertificateAddressError,
  parseCalendarYear,
  UnsupportedCertificateTextError,
} from "@/lib/donations/certificates";
import { listAnnualDonations } from "@/lib/donations/store";

const noStore = {
  "Cache-Control": "private, no-store, max-age=0, must-revalidate",
  Pragma: "no-cache",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

function message(status: number, text: string): Response {
  return new Response(text, {
    status,
    headers: { ...noStore, "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function GET(request: Request): Promise<Response> {
  if (!hasValidTreasurySession(request)) {
    return message(401, "Se requiere una sesión de Tesorería.");
  }

  const url = new URL(request.url);
  const year = parseCalendarYear(url.searchParams.get("year"));
  const recipientId = url.searchParams.get("recipientId");
  const view = url.searchParams.get("view");
  if (
    year === null ||
    !isSafeRecipientId(recipientId) ||
    (view !== null && view !== "print")
  ) {
    return message(400, "Año o destinatario no válido.");
  }

  try {
    const data = await listAnnualDonations(year);
    const recipient = data.recipients.find((row) => row.id === recipientId);
    if (!recipient) return message(404, "No se encontró el certificado solicitado.");
    const pdf = await generateDonationCertificatePdf(recipient, year);
    const disposition = view === "print" ? "inline" : "attachment";
    const filename = "certificado-donativos-" + year + ".pdf";
    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        ...noStore,
        "Content-Type": "application/pdf",
        "Content-Disposition": disposition + '; filename="' + filename + '"',
      },
    });
  } catch (error) {
    if (error instanceof MissingCertificateAddressError) {
      return message(422, "Completa la dirección fiscal del donante antes de generar el certificado.");
    }
    if (error instanceof UnsupportedCertificateTextError) {
      return message(
        422,
        "El nombre, NIF/NIE o los datos fiscales contienen caracteres no compatibles con la plantilla PDF. Corrige el dato antes de generar el certificado.",
      );
    }
    return message(503, "No se pudo generar el PDF. Comprueba los datos e inténtalo de nuevo.");
  }
}
