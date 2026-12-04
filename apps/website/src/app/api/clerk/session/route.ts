import { auth, clerkClient } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";

const noStore = { "Cache-Control": "private, no-store" };

export async function GET() {
  const { isAuthenticated } = await auth();
  return Response.json({ signedIn: isAuthenticated }, { headers: noStore });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || (fetchSite && fetchSite !== "same-origin")) {
    return new Response(null, { status: 403, headers: noStore });
  }

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return new Response(null, { status: 403, headers: noStore });
  }

  if (originHost !== request.headers.get("host") && originHost !== request.nextUrl.host) {
    return new Response(null, { status: 403, headers: noStore });
  }

  const { sessionId } = await auth();
  if (sessionId) {
    const clerk = await clerkClient();
    await clerk.sessions.revokeSession(sessionId);
  }

  return new Response(null, { status: 303, headers: { ...noStore, Location: "/docs" } });
}
