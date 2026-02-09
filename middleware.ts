import { NextRequest, NextResponse } from 'next/server';

// Middleware to protect routes
export function middleware(request: NextRequest) {
  // Define protected routes
  const protectedPaths = ['/dashboard'];
  const isProtectedPath = protectedPaths.some(path =>
    request.nextUrl.pathname.startsWith(path)
  );

  // Get auth token from cookies/localStorage
  const token = request.cookies.get('auth_token')?.value || null;

  // If accessing a protected route without a token, redirect to signin
  if (isProtectedPath && !token) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // If accessing signin/signup while logged in, redirect to dashboard
  const isAuthPath = request.nextUrl.pathname.startsWith('/signin') ||
                     request.nextUrl.pathname.startsWith('/signup');

  if (isAuthPath && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// Apply middleware to specific paths
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};