import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token");

  // ✅ Allow public routes
  if (
    pathname.startsWith("/partner") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register")||
    pathname.startsWith("/api/public")
  ) {
    return NextResponse.next();
  }
  if (pathname.startsWith("/pharmacy/pending"))
    {
    if (!token) {
      return NextResponse.redirect(new URL ("/login",req.url));
    }
    return NextResponse.next();
  }

  // Example: protect admin & pharmacy dashboards
  if (pathname.startsWith("/admin") || pathname.startsWith("/pharmacy/dashboard")) {
    const token = req.cookies.get("token");
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}
