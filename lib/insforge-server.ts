import { createServerClient, createAuthActions } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";

/**
 * Creates an InsForge Server Client for reading data in Server Components, 
 * Route Handlers, and Server Actions.
 */
export const createInsforgeServer = async () => {
  const cookieStore = await cookies();
  return createServerClient({
    baseUrl: process.env.NEXT_PUBLIC_INSFORGE_URL!,
    anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    cookies: {
      get: (name) => cookieStore.get(name)?.value,
    },
  });
};

/**
 * Creates an InsForge Auth Actions Client for mutating auth state (login, signout, callback)
 * inside Server Actions or Route Handlers.
 */
export const createInsforgeAuthActions = async () => {
  const cookieStore = await cookies();
  return createAuthActions({
    baseUrl: process.env.NEXT_PUBLIC_INSFORGE_URL!,
    anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    cookies: {
      get: (name) => cookieStore.get(name)?.value,
      set: (...args: any[]) => {
        if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          const { name, value, ...options } = args[0];
          cookieStore.set(name, value, options);
        } else if (args.length >= 2) {
          const [name, value, options] = args;
          cookieStore.set(name, value, options);
        }
      },
      delete: (...args: any[]) => {
        if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          cookieStore.delete(args[0].name);
        } else if (args.length >= 1) {
          cookieStore.delete(args[0]);
        }
      },
    },
  });
};
