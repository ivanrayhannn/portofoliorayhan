import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const authenticated = await verifySessionToken(token);

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!authenticated) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
  }

  const isMutatingApi =
    (pathname.startsWith("/api/profile") ||
      pathname.startsWith("/api/case-studies") ||
      pathname.startsWith("/api/settings")) &&
    ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);

  if (isMutatingApi && !authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/profile",
    "/api/profile/:path*",
    "/api/case-studies",
    "/api/case-studies/:path*",
    "/api/settings",
    "/api/settings/:path*",
  ],
};
