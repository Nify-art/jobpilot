import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createAuthActions } from "@insforge/sdk/ssr";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("insforge_code");
  
  const cookieStore = await cookies();
  const verifier = cookieStore.get("insforge_code_verifier")?.value;

  if (!code || !verifier) {
    console.error("[AuthCallback] Missing code or verifier. code:", !!code, "verifier:", !!verifier);
    return NextResponse.redirect(new URL("/login?error=auth_exchange_failed", request.url));
  }

  // Create redirect to dashboard upon successful verification
  const response = NextResponse.redirect(new URL("/dashboard", request.url));

  try {
    const auth = createAuthActions({
      baseUrl: process.env.NEXT_PUBLIC_INSFORGE_URL!,
      anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
      requestCookies: request.cookies,
      responseCookies: response.cookies,
    });

    const { error } = await auth.exchangeOAuthCode(code, verifier);

    if (error) {
      console.error("[AuthCallback] exchangeOAuthCode failed:", error);
      return NextResponse.redirect(new URL("/login?error=auth_exchange_failed", request.url));
    }

    // Clean up the verifier cookie on success
    response.cookies.delete("insforge_code_verifier");
    return response;
  } catch (err) {
    console.error("[AuthCallback] OAuth exchange threw an exception:", err);
    return NextResponse.redirect(new URL("/login?error=auth_exchange_failed", request.url));
  }
}
