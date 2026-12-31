import {
  createTreasurySession,
  isSameOriginPost,
  isTreasuryAuthConfigured,
  readRequestText,
  TREASURY_SESSION_COOKIE,
  TREASURY_SESSION_MAX_AGE_SECONDS,
  verifyTreasuryLogin,
} from "@/lib/donations/certificates";

function redirect(request: Request, path: string, cookie?: string): Response {
  const headers = new Headers({
    Location: new URL(path, request.url).toString(),
    "Cache-Control": "no-store, private, max-age=0",
    Pragma: "no-cache",
  });
  if (cookie) headers.append("Set-Cookie", cookie);
  return new Response(null, { status: 303, headers });
}

function sessionCookie(value: string, request: Request): string {
  const secure =
    process.env.NODE_ENV === "production" ||
    new URL(request.url).protocol === "https:";
  return [
    TREASURY_SESSION_COOKIE + "=" + value,
    "Path=/",
    "Max-Age=" + TREASURY_SESSION_MAX_AGE_SECONDS,
    "HttpOnly",
    "SameSite=Strict",
    secure ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

function expiredCookie(request: Request): string {
  const secure =
    process.env.NODE_ENV === "production" ||
    new URL(request.url).protocol === "https:";
  return [
    TREASURY_SESSION_COOKIE + "=",
    "Path=/",
    "Max-Age=0",
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    "HttpOnly",
    "SameSite=Strict",
    secure ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

export async function POST(request: Request): Promise<Response> {
  if (!isSameOriginPost(request)) {
    return new Response("Solicitud no permitida", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const body = await readRequestText(request, 4_096);
  if (body === null) {
    return new Response("Solicitud no válida", {
      status: 413,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const form = new URLSearchParams(body);
  const action = form.get("action");
  if (action === "logout" && form.getAll("action").length === 1) {
    return redirect(request, "/tesoreria/login", expiredCookie(request));
  }

  if (
    !isTreasuryAuthConfigured() ||
    form.getAll("token").length !== 1 ||
    !verifyTreasuryLogin(form.get("token") || "")
  ) {
    return redirect(request, "/tesoreria/login?error=1");
  }

  const session = createTreasurySession();
  if (!session) {
    return new Response("Tesorería no disponible", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
  return redirect(request, "/tesoreria", sessionCookie(session, request));
}
