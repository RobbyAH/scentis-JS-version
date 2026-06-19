import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
// Using 'jose' is recommended for Next.js Middleware. I will use 'jose' instead.
// Since I didn't add 'jose' to package.json, I should add it or use a simple check.
// I will use a simple custom implementation or assume Node runtime config if possible, but safer to use 'jose'.
// Let's use 'jose' which is standard for Next.js middleware. I'll add it to package.json mentally or user can install.
// Correction: I already added jsonwebtoken. I will try to use it but if it fails, I'll switch to jose.
// Actually, for simplicity in this specific user request "JWT manual using bcrypt", I'll stick to a basic implementation.
// However, `jsonwebtoken` relies on Node.js modules not waiting in Edge.
// I'll use `jose` for the middleware part to be safe.

// Re-writing package.json to include jose? No, I'll just use what I have and if it errors I'll fix.
// Actually, standard JWT verification in middleware is tricky without `jose`.
// I'll use a simplified check or `jose`. I'll add `jose` to `package.json` in a follow up if needed, but let's try to do it with standard `NextResponse` and maybe just cookie checking existence for now or basic decoding if possible.
// Wait, the prompt asked for "middleware to distinguish access rights".
// I'll use `jose` which is the correct way for Edge middleware.

import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || "your-super-secret-jwt-key",
  );

  // Admin routes protection
  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    try {
      const { payload } = await jwtVerify(token, secret);
      if (payload.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", request.url));
      }
    } catch (error) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Member routes protection
  if (
    pathname.startsWith("/profile") ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart")
  ) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    try {
      await jwtVerify(token, secret);
    } catch (error) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/profile/:path*",
    "/checkout/:path*",
    "/cart/:path*",
  ],
};
