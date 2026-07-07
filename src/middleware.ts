import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check NextAuth session cookies
  const hasSession = 
    request.cookies.has("authjs.session-token") || 
    request.cookies.has("__Secure-authjs.session-token") ||
    request.cookies.has("next-auth.session-token") || 
    request.cookies.has("__Secure-next-auth.session-token")

  // Protected Admin Routes
  if (pathname.startsWith("/admin")) {
    if (!hasSession) {
      return NextResponse.redirect(new URL("/login?callbackUrl=/admin", request.url))
    }
    // Note: We bypass strict role checking here to avoid Edge Runtime crashes with NextAuth v5.
    // Real role enforcement should happen on the server components and API routes.
  }

  // Protected Customer Routes
  if (pathname.startsWith("/dashboard")) {
    if (!hasSession) {
      return NextResponse.redirect(new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, request.url))
    }
  }

  // Auth Routes (don't let logged in users see login/register)
  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    if (hasSession) {
      return NextResponse.redirect(new URL("/dashboard", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/admin/:path*", 
    "/dashboard/:path*",
    "/login",
    "/register"
  ]
}
