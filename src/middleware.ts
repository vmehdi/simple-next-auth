import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;

  // Get the auth cookie
  const authCookie = request.cookies.get('auth_user');

  // If user is trying to access dashboard without auth, redirect to auth
  if (path === '/dashboard' && !authCookie) {
    return NextResponse.redirect(new URL('/auth', request.url));
  }

  // If user is authenticated and trying to access auth page, redirect to dashboard
  if (path === '/auth' && authCookie) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/auth', '/dashboard'],
};
