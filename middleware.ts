import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@insforge/sdk/ssr/middleware";

export async function middleware(request: NextRequest) {
  // 1. Create a baseline response that forwards headers
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // 2. Synchronize cookies and check session validity
  const result = await updateSession({
    baseUrl: process.env.NEXT_PUBLIC_INSFORGE_URL!,
    anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    requestCookies: {
      get: (name) => request.cookies.get(name)?.value,
      set: (...args: any[]) => {
        if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          request.cookies.set(args[0]);
        } else if (args.length >= 2) {
          request.cookies.set(args[0], args[1]);
        }
      },
      delete: (...args: any[]) => {
        if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          request.cookies.delete(args[0].name);
        } else if (args.length >= 1) {
          request.cookies.delete(args[0]);
        }
      },
    },
    responseCookies: {
      get: (name) => response.cookies.get(name)?.value,
      set: (...args: any[]) => {
        if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          const { name, value, ...options } = args[0];
          response.cookies.set(name, value, options);
        } else if (args.length >= 2) {
          const [name, value, options] = args;
          response.cookies.set(name, value, options);
        }
      },
      delete: (...args: any[]) => {
        if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          response.cookies.delete(args[0].name);
        } else if (args.length >= 1) {
          response.cookies.delete(args[0]);
        }
      },
    },
  });

  const hasSession = !!result.accessToken;
  const { pathname } = request.nextUrl;

  // 3. Define path categories
  const isProtectedRoute = ["/dashboard", "/profile", "/find-jobs"].some((route) =>
    pathname.startsWith(route)
  );

  const isAuthRoute = pathname === "/login";

  // 4. Redirect rules
  if (isProtectedRoute && !hasSession) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && hasSession) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, assets)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|images|logo.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
