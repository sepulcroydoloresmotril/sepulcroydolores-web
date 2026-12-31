import "server-only";

import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  PDFDocument,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFImage,
  type PDFPage,
} from "pdf-lib";
import type { AnnualRecipient } from "@/lib/donations/store";

export const TREASURY_SESSION_COOKIE = "cofradia_treasury_session";
export const TREASURY_SESSION_MAX_AGE_SECONDS = 6 * 60 * 60;

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 44;
const INK = rgb(0.13, 0.14, 0.13);
const MUTED = rgb(0.36, 0.36, 0.33);
const BURGUNDY = rgb(153 / 255, 27 / 255, 30 / 255);
const RULE = rgb(0.89, 0.84, 0.84);
const COFRADIA_NAME = "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";
const COFRADIA_TAX_ID = "G18252254";
const SECRETARY_NAME = "Ana María Navarro Díaz";

type CertificateIssuer = {
  name: string;
  taxId: string;
  address: string;
  signatory: string;
  role: string;
  hasConfiguredFiscalIdentity: boolean;
  isEligibleForArticle16: boolean;
};

export class UnsupportedCertificateTextError extends Error {
  constructor() {
    super("certificate_unsupported_text");
    this.name = "UnsupportedCertificateTextError";
  }
}

export class MissingCertificateAddressError extends Error {
  constructor() {
    super("certificate_missing_address");
    this.name = "MissingCertificateAddressError";
  }
}

export type CertificateDonorInput = {
  name: string;
  taxId: string;
  email: string;
  address?: string;
};

function getSessionSecret(): string | null {
  const value = process.env.DONATIONS_ADMIN_SESSION_SECRET;
  return value && value.length >= 32 ? value : null;
}

function getAdminToken(): string | null {
  const value = process.env.DONATIONS_ADMIN_TOKEN;
  return value && value.length >= 32 ? value : null;
}

export function isTreasuryAuthConfigured(): boolean {
  return getAdminToken() !== null && getSessionSecret() !== null;
}

export function isTreasuryLiveEmailEnabled(): boolean {
  const issuer = getIssuer();
  return Boolean(
    isCertificateIssuanceEnabled(issuer) &&
      process.env.DONATIONS_EMAIL_MODE === "email" &&
      process.env.DONATIONS_CERTIFICATE_LIVE_EMAIL_AUTHORIZED === "true" &&
      process.env.DONATIONS_EMAIL_FROM &&
      process.env.DONATIONS_EMAIL_RESEND_API_KEY,
  );
}

function constantTimeTextEqual(left: string, right: string): boolean {
  const leftDigest = createHash("sha256").update(left, "utf8").digest();
  const rightDigest = createHash("sha256").update(right, "utf8").digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function verifyTreasuryLogin(candidate: string): boolean {
  const expected = getAdminToken();
  if (!expected || candidate.length > 512) return false;
  return constantTimeTextEqual(candidate, expected);
}

export function createTreasurySession(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const issuedAt = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      issuedAt,
      expiresAt: issuedAt + TREASURY_SESSION_MAX_AGE_SECONDS,
      nonce: randomBytes(18).toString("base64url"),
    }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return payload + "." + signature;
}

export function verifyTreasurySession(token: string | null | undefined): boolean {
  const secret = getSessionSecret();
  if (!secret || !token || token.length > 512) return false;

  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const payload = parts[0];
  const signature = parts[1];
  const expectedSignature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  if (!constantTimeTextEqual(signature, expectedSignature)) return false;

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { issuedAt?: unknown; expiresAt?: unknown; nonce?: unknown };
    const now = Math.floor(Date.now() / 1000);
    if (
      typeof session.issuedAt !== "number" ||
      typeof session.expiresAt !== "number" ||
      typeof session.nonce !== "string"
    ) {
      return false;
    }
    return (
      Number.isSafeInteger(session.issuedAt) &&
      Number.isSafeInteger(session.expiresAt) &&
      session.nonce.length >= 16 &&
      session.issuedAt <= now + 60 &&
      session.expiresAt > now &&
      session.expiresAt - session.issuedAt <= TREASURY_SESSION_MAX_AGE_SECONDS
    );
  } catch {
    return false;
  }
}

export function hasValidTreasurySession(request: Request): boolean {
  return (
    isTreasuryAuthConfigured() &&
    verifyTreasurySession(
      getCookieValue(
        request.headers.get("cookie"),
        TREASURY_SESSION_COOKIE,
      ),
    )
  );
}

export function getCookieValue(
  cookieHeader: string | null,
  name: string,
): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() === name) {
      return part.slice(separator + 1).trim();
    }
  }
  return null;
}

export function isSameOriginPost(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    const forwardedHost = request.headers
      .get("x-forwarded-host")
      ?.split(",")[0]
      ?.trim();
    const host = forwardedHost || request.headers.get("host") || requestUrl.host;
    const forwardedProtocol = request.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      ?.trim()
      ?.replace(/:$/, "");
    const protocol = forwardedProtocol || requestUrl.protocol.replace(/:$/, "");
    const expectedOrigin = protocol + "://" + host;
    return (
      originUrl.origin === expectedOrigin &&
      (originUrl.protocol === "https:" || originUrl.protocol === "http:") &&
      !originUrl.username &&
      !originUrl.password
    );
  } catch {
    return false;
  }
}

function madridDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  return year && month && day ? year + "-" + month + "-" + day : "";
}

function currentMadridYear(): number {
  return Number(madridDateKey(new Date()).slice(0, 4));
}

export async function readRequestText(
  request: Request,
  maxBytes = 16_384,
): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let result = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      result += decoder.decode(value, { stream: true });
    }
    return result + decoder.decode();
  } catch {
    return null;
  }
}

export async function readJsonRecord(
  request: Request,
  maxBytes = 16_384,
): Promise<Record<string, unknown> | null> {
  const text = await readRequestText(request, maxBytes);
  if (text === null) return null;
  try {
    const value: unknown = JSON.parse(text);
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }
  } catch {
    return null;
  }
  return null;
}

export function parseCalendarYear(value: unknown): number | null {
  if (typeof value !== "string" || !/^\d{4}$/.test(value)) return null;
  const year = Number(value);
  const currentYear = currentMadridYear();
  return year >= 2000 && year <= currentYear ? year : null;
}

export function isSafeRecipientId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 160 &&
    /^[a-zA-Z0-9._:-]+$/.test(value)
  );
}

export function isSafeDonationReference(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 160 &&
    /^[a-zA-Z0-9._:-]+$/.test(value)
  );
}

export function cleanDonorField(
  value: unknown,
  maxLength: number,
  collapseWhitespace = true,
): string | null {
  if (typeof value !== "string") return null;
  const withoutControls = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  const cleaned = collapseWhitespace
    ? withoutControls.replace(/\s+/g, " ")
    : withoutControls;
  if (!cleaned || cleaned.length > maxLength) return null;
  return cleaned;
}

export function parseCertificateDonor(value: unknown): CertificateDonorInput | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  const donor = value as Record<string, unknown>;
  const name = cleanDonorField(donor.name, 150);
  const rawTaxId = cleanDonorField(donor.taxId, 32);
  const email = cleanDonorField(donor.email, 254)?.toLowerCase();
  const address = cleanDonorField(donor.address, 250);
  const taxId = rawTaxId?.toUpperCase().replace(/[\s.-]/g, "");
  if (
    !name ||
    name.length < 2 ||
    !taxId ||
    !/^[A-Z0-9]{4,24}$/.test(taxId) ||
    !email ||
    !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email) ||
    (donor.address !== undefined && (!address || address.length < 5))
  ) {
    return null;
  }
  return { name, taxId, email, ...(address ? { address } : {}) };
}

export function parseDonationAmountToCents(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().replace(",", ".");
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(normalized)) return null;
  const parts = normalized.split(".");
  const cents = Number(parts[0]) * 100 + Number((parts[1] || "").padEnd(2, "0"));
  return Number.isSafeInteger(cents) && cents > 0 && cents <= 100_000_000
    ? cents
    : null;
}

export function isValidDonationDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day ||
    year < 2000
  ) {
    return false;
  }
  const todayInMadrid = madridDateKey(new Date());
  return value <= todayInMadrid;
}

function getIssuer(): CertificateIssuer {
  const configuredName = process.env.COFRADIA_CERTIFICATE_NAME?.trim();
  const configuredTaxId = process.env.COFRADIA_CERTIFICATE_TAX_ID?.trim();
  const configuredAddress = process.env.COFRADIA_CERTIFICATE_ADDRESS?.trim();
  const configuredSignatory = process.env.DONATIONS_CERTIFICATE_SIGNATORY?.trim();
  const configuredRole = process.env.DONATIONS_CERTIFICATE_SIGNATORY_ROLE?.trim();
  const hasConfiguredFiscalIdentity = Boolean(
    configuredName && configuredTaxId && configuredSignatory && configuredRole,
  );

  return {
    name: configuredName || COFRADIA_NAME,
    taxId: configuredTaxId || COFRADIA_TAX_ID,
    address: configuredAddress || "Motril (Granada)",
    signatory: configuredSignatory || SECRETARY_NAME,
    role: configuredRole || "Secretaría",
    hasConfiguredFiscalIdentity,
    isEligibleForArticle16:
      process.env.COFRADIA_CERTIFICATE_ART16_ELIGIBLE === "true",
  };
}

function isCertificateIssuanceEnabled(issuer: CertificateIssuer): boolean {
  return process.env.NODE_ENV === "production"
    && process.env.DONATIONS_STRIPE_MODE === "live"
    && process.env.DONATIONS_CERTIFICATES_LIVE_ISSUANCE === "true"
    && issuer.isEligibleForArticle16
    && issuer.hasConfiguredFiscalIdentity;
}

function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function normalizePdfText(value: string): string {
  return value
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function splitLines(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number,
): string[] {
  const words = normalizePdfText(text).split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (font.widthOfTextAtSize(next, fontSize) <= maxWidth || !line) {
      line = next;
      continue;
    }
    lines.push(line);
    line = word;
  }
  if (line) lines.push(line);
  return lines;
}

function drawWrapped(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  width: number,
  font: PDFFont,
  size: number,
  color = INK,
  lineHeight = size * 1.45,
): number {
  const lines = splitLines(text, font, size, width);
  let currentY = y;
  for (const line of lines) {
    page.drawText(line, { x, y: currentY, size, font, color });
    currentY -= lineHeight;
  }
  return currentY;
}

function requireValidCertificateLedger(recipient: AnnualRecipient): void {
  if (
    !recipient ||
    !Number.isSafeInteger(recipient.total) ||
    recipient.total <= 0 ||
    !Array.isArray(recipient.donations) ||
    recipient.donations.length === 0
  ) {
    throw new Error("Invalid certificate ledger");
  }

  let calculatedTotal = 0;
  for (const donation of recipient.donations) {
    if (
      !Number.isSafeInteger(donation.amount) ||
      !Number.isSafeInteger(donation.refunded) ||
      donation.amount <= 0 ||
      donation.refunded < 0 ||
      donation.refunded > donation.amount ||
      !isValidLedgerDonationDate(donation.date) ||
      !["manto", "general"].includes(donation.purpose)
    ) {
      throw new Error("Invalid certificate ledger");
    }
    calculatedTotal += donation.amount - donation.refunded;
  }

  if (calculatedTotal !== recipient.total) {
    throw new Error("Invalid certificate ledger");
  }
}

function isValidLedgerDonationDate(value: string): boolean {
  const datePart = value.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return false;
  const [year, month, day] = datePart.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const calendarDateIsValid =
    year >= 2000 &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
  if (!calendarDateIsValid) return false;
  return value.length === 10 || (value[10] === "T" && Number.isFinite(Date.parse(value)));
}

function addPage(
  document: PDFDocument,
  boldFont: PDFFont,
  crest: PDFImage,
  issuer: CertificateIssuer,
  year: number,
  isSandbox: boolean,
): { page: PDFPage; y: number } {
  const page = document.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const right = PAGE_WIDTH - MARGIN;
  page.drawImage(crest, { x: MARGIN, y: PAGE_HEIGHT - 97, width: 52, height: 52 });
  drawWrapped(page, issuer.name.toLocaleUpperCase("es-ES"), MARGIN + 63, PAGE_HEIGHT - 57, right - MARGIN - 63, boldFont, 12, BURGUNDY, 15);
  page.drawLine({
    start: { x: MARGIN, y: PAGE_HEIGHT - 109 },
    end: { x: right, y: PAGE_HEIGHT - 109 },
    thickness: 1.15,
    color: BURGUNDY,
  });
  page.drawText("CERTIFICADO DE APORTACIONES  /  " + year, {
    x: MARGIN, y: 29, size: 7.5, font: boldFont, color: MUTED,
  });
  if (isSandbox) {
    page.drawText("COPIA DE PRUEBA - NO ENTREGAR AL DONANTE", {
      x: right - 218, y: 29, size: 7, font: boldFont, color: BURGUNDY,
    });
  }
  return { page, y: PAGE_HEIGHT - 137 };
}

function drawTableHeader(page: PDFPage, y: number, boldFont: PDFFont): number {
  const columns = [
    { label: "FECHA", x: MARGIN + 7 },
    { label: "DESTINO", x: 123 },
    { label: "BRUTO", x: 303 },
    { label: "DEVOLUCIÓN", x: 379 },
    { label: "NETO", x: 475 },
  ];
  page.drawRectangle({
    x: MARGIN, y: y - 7, width: PAGE_WIDTH - MARGIN * 2, height: 20, color: BURGUNDY,
  });
  for (const column of columns) {
    page.drawText(column.label, {
      x: column.x, y, size: 7.8, font: boldFont, color: rgb(1, 1, 1),
    });
  }
  return y - 20;
}

function purposeLabel(purpose: "manto" | "general"): string {
  return purpose === "manto" ? "Realización del manto procesional" : "Fines propios de la Cofradía";
}

const shortNumbers = [
  "cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "veintiún", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis",
  "veintisiete", "veintiocho", "veintinueve",
];
const tens = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const hundreds = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

function integerInWords(n: number): string {
  if (n < 30) return shortNumbers[n];
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " y " + shortNumbers[n % 10] : "");
  if (n === 100) return "cien";
  if (n < 1000) return hundreds[Math.floor(n / 100)] + (n % 100 ? " " + integerInWords(n % 100) : "");
  const scale = n >= 1_000_000_000_000 ? 1_000_000_000_000 : n >= 1_000_000 ? 1_000_000 : 1000;
  const count = Math.floor(n / scale);
  const label = scale === 1000
    ? (count === 1 ? "mil" : integerInWords(count) + " mil")
    : count === 1
      ? (scale === 1_000_000 ? "un millón" : "un billón")
      : integerInWords(count) + (scale === 1_000_000 ? " millones" : " billones");
  return label + (n % scale ? " " + integerInWords(n % scale) : "");
}

function amountInWords(cents: number): string {
  const euros = Math.floor(cents / 100);
  const remainder = cents % 100;
  const units = euros === 1 ? " euro" : euros > 0 && euros % 1_000_000 === 0 ? " de euros" : " euros";
  return integerInWords(euros) + units + (remainder
    ? " y " + integerInWords(remainder) + (remainder === 1 ? " céntimo" : " céntimos")
    : "");
}

const IRPF_NOTE = "Información general del IRPF (art. 19 de la Ley 49/2002): 80 % hasta 250 € de base de deducción y 40 % sobre el exceso. Este último porcentaje asciende al 45 % si se donó con derecho a deducción a la misma entidad en los dos ejercicios anteriores y el importe de cada uno de los dos ejercicios más recientes iguala o supera al del anterior.";

export async function generateDonationCertificatePdf(
  recipient: AnnualRecipient,
  year: number,
  issuedAt = new Date(),
): Promise<Uint8Array> {
  requireValidCertificateLedger(recipient);
  if (!Number.isInteger(year) || year < 2000 || year > currentMadridYear()) throw new Error("Invalid certificate year");

  const issuer = getIssuer();
  const isSandbox = !isCertificateIssuanceEnabled(issuer);
  if (!isSandbox && !recipient.address) throw new MissingCertificateAddressError();
  const pdf = await PDFDocument.create();
  const [bodyFont, boldFont, serifFont, crest] = await Promise.all([
    pdf.embedFont(StandardFonts.Helvetica),
    pdf.embedFont(StandardFonts.HelveticaBold),
    pdf.embedFont(StandardFonts.TimesRoman),
    readFile(join(process.cwd(), "src/lib/donations/escudo-certificado.png")).then((asset) => pdf.embedPng(asset)),
  ]);
  try {
    for (const value of [
      recipient.name, recipient.taxId, recipient.address ?? "", issuer.name, issuer.taxId,
      issuer.address, issuer.signatory, issuer.role,
    ]) {
      bodyFont.widthOfTextAtSize(normalizePdfText(value), 8);
    }
  } catch {
    throw new UnsupportedCertificateTextError();
  }

  pdf.setTitle("Certificado de aportaciones realizadas en el ejercicio " + year);
  pdf.setSubject("Certificado anual de donativos");
  pdf.setAuthor(issuer.name);
  pdf.setLanguage("es-ES");
  pdf.setCreationDate(issuedAt);
  pdf.setModificationDate(issuedAt);

  const width = PAGE_WIDTH - MARGIN * 2;
  const newPage = () => addPage(pdf, boldFont, crest, issuer, year, isSandbox);
  let { page, y } = newPage();
  const paragraph = (value: string, size = 9.2, font = bodyFont, color = INK) => {
    y = drawWrapped(page, value, MARGIN, y, width, font, size, color, size * 1.37);
  };

  paragraph("Certificado de aportaciones realizadas", 21, serifFont, BURGUNDY);
  paragraph("en el ejercicio " + year, 17, serifFont, BURGUNDY);
  y -= 10;
  paragraph("Nombre del donante: " + recipient.name, 9.5, boldFont);
  paragraph("Dirección del donante: " + (recipient.address || "Pendiente de consignar") + "  |  NIF/NIE: " + recipient.taxId);
  y -= 10;
  const capacity = issuer.role === "Secretaría" ? "secretaria" : "en calidad de " + issuer.role;
  paragraph("D.ª " + issuer.signatory + ", " + capacity + " de la " + issuer.name + ", con CIF " + issuer.taxId + " y domicilio en " + issuer.address + ".");
  y -= 4;
  paragraph("CERTIFICA", 11, boldFont, BURGUNDY);
  y -= 4;

  const clauses = [
    "Que la " + issuer.name + " es una entidad inscrita en el Registro de Entidades Religiosas de la Secretaría de Estado de Justicia.",
    "Que la " + issuer.name + " está acogida al régimen previsto en el artículo 16 de la Ley 49/2002, de 23 de diciembre, de régimen fiscal de las entidades sin fines lucrativos y de los incentivos fiscales al mecenazgo.",
    "Que, según los datos que obran en nuestro poder a la fecha de emisión de este certificado, en el ejercicio " + year + " hemos recibido de " + recipient.name + ", con NIF/NIE " + recipient.taxId + ", la cantidad de " + formatCurrency(recipient.total) + " (" + amountInWords(recipient.total) + ").",
    "Que dicha cantidad se ha entregado en concepto de donativo con carácter irrevocable y se ha destinado a los fines específicos de la " + issuer.name + ".",
  ];
  for (const clause of clauses) {
    page.drawText("•", { x: MARGIN, y, size: 9, font: boldFont, color: BURGUNDY });
    y = drawWrapped(page, clause, MARGIN + 12, y, width - 12, bodyFont, 9, INK, 12) - 4;
  }
  y -= 9;

  let tableY = drawTableHeader(page, y, boldFont);
  for (const donation of recipient.donations) {
    const [paymentYear, paymentMonth, paymentDay] = donation.date.slice(0, 10).split("-");
    const labels = [
      paymentDay + "/" + paymentMonth + "/" + paymentYear, purposeLabel(donation.purpose),
      formatCurrency(donation.amount), formatCurrency(donation.refunded),
      formatCurrency(donation.amount - donation.refunded),
    ];
    const fonts = [bodyFont, bodyFont, bodyFont, bodyFont, boldFont];
    const columnWidths = [65, 171, 69, 89, 68];
    const columnPositions = [MARGIN + 7, 123, 303, 379, 475];
    const cells = labels.map((label, index) => splitLines(label, fonts[index], 8, columnWidths[index]));
    const rowHeight = Math.max(...cells.map((rows) => rows.length), 1) * 10 + 13;
    if (tableY - rowHeight < 72) {
      ({ page, y } = newPage());
      tableY = drawTableHeader(page, y, boldFont);
    }
    cells.forEach((lines, index) => {
      lines.forEach((line, lineIndex) => {
        page.drawText(line, {
          x: columnPositions[index], y: tableY - 9 - lineIndex * 10, size: 8,
          font: fonts[index], color: index === 4 ? BURGUNDY : INK,
        });
      });
    });
    tableY -= rowHeight;
    page.drawLine({
      start: { x: MARGIN, y: tableY + 1 },
      end: { x: PAGE_WIDTH - MARGIN, y: tableY + 1 },
      thickness: 0.45, color: RULE,
    });
  }
  y = tableY - 19;
  if (y < 215) ({ page, y } = newPage());
  paragraph("Total del ejercicio: " + formatCurrency(recipient.total), 11, boldFont, BURGUNDY);
  y -= 6;
  paragraph("Le agradecemos sinceramente la confianza depositada en nosotros.");
  paragraph("Certificado fiscal emitido en Motril el " + formatDate(issuedAt.toISOString()) + ".", 9.2, boldFont);
  y -= 6;
  paragraph("Nota: este certificado anula y sustituye a cualquier otro justificante de las aportaciones aquí recogidas. Los datos relativos a la aportación serán comunicados a la Agencia Tributaria.", 7.8, bodyFont, MUTED);
  y -= 4;
  paragraph(IRPF_NOTE, 7.8, bodyFont, MUTED);
  y -= 12;
  paragraph(issuer.signatory === SECRETARY_NAME ? "Ana Navarro" : issuer.signatory, 9.3, boldFont);
  paragraph(issuer.role, 8.5, boldFont, BURGUNDY);
  paragraph(issuer.name, 8.5);

  return pdf.save();
}
