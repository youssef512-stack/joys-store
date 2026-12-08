import { NextResponse, type NextRequest } from "next/server";

/**
 * Optimistic gate for the staff area: no session cookie → login page.
 * The real authorization (session lookup in the database) happens in requireAdmin() on every admin page / action / API.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasCookie = request.cookies.has("joys_admin");
  if (pathname.startsWith("/admin") && pathname !== "/admin/connexion" && !hasCookie) {
    return NextResponse.redirect(new URL("/admin/connexion", request.url));
  }
  const res = NextResponse.next();
  if (pathname.startsWith("/admin")) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "no-store");
  }
  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
