import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Conduce Bien", description: "Reportes ciudadanos documentados de incidentes de tránsito." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE"><body>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-rojo px-5 py-4">
        <Link href="/" className="text-xl font-extrabold">Conduce Bien</Link>
        <nav className="flex gap-5">
          <Link href="/#como-funciona">Cómo funciona</Link>
          <Link href="/reportar" className="font-semibold text-rojo">Reportar</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="bg-niebla px-5 py-8 text-sm">
        Iniciativa ciudadana independiente. No pertenece al MTC ni a ninguna municipalidad.
      </footer>
    </body></html>
  );
}
