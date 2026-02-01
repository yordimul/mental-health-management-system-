import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const isPublicPath = path === '/login' || path === '/'
  const token = request.cookies.get('auth-token')?.value

  // Redirect to login if accessing protected routes without token
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Redirect away from login if already authenticated
  if (isPublicPath && token && path === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/doctor/:path*',
    '/nurse/:path*',
    '/receptionist/:path*',
    '/dashboard/:path*',
    '/login',
  ],
}