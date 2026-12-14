import { NextResponse, type NextRequest } from "next/server";
import { checkStaffAuth, staffCredentialsConfigured } from "@/lib/staff-auth";

/** Asks for the staff login on /admin. The admin pages check it again on the server. */
export function proxy(request: NextRequest) {
  if (!staffCredentialsConfigured()) return NextResponse.next(); // dev/demo mode: the page guard decides
  if (checkStaffAuth(request.headers.get("authorization"))) return NextResponse.next();
  return new NextResponse("Staff login required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="CareShore coordinators", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
