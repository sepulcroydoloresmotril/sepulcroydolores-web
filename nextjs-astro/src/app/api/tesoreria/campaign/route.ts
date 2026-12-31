import { isSameOriginPost, hasValidTreasurySession, readJsonRecord } from "@/lib/donations/certificates";
import { expireOpenMantleSessions } from "@/lib/donations/campaign";
import { setCampaignOpen } from "@/lib/donations/store";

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

  const input = await readJsonRecord(request, 1_024);
  if (typeof input?.open !== "boolean") {
    return jsonResponse({ error: "Estado de campaña no válido." }, 400);
  }

  try {
    await setCampaignOpen(input.open);
    if (input.open) {
      return jsonResponse({ open: true, expired: true });
    }

    try {
      await expireOpenMantleSessions();
      return jsonResponse({ open: false, expired: true });
    } catch {
      // The campaign remains closed; calling this route with open=false retries expiry.
      return jsonResponse({ open: false, expired: false });
    }
  } catch {
    return jsonResponse(
      { error: "No se pudo actualizar la campaña." },
      503,
    );
  }
}
