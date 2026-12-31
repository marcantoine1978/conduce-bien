import { createBrowserClient } from "@supabase/ssr";

export function crearCliente() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const clave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && clave ? createBrowserClient(url, clave) : null;
}
