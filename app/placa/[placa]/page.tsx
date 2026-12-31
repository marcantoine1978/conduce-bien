import { notFound } from "next/navigation";
import { normalizarPlaca } from "@/lib/placa";

export default async function Placa({ params }: { params: Promise<{ placa: string }> }) {
  const placa = normalizarPlaca((await params).placa);
  if (!placa) notFound();
  return (
    <section className="px-5 py-12">
      <h1 className="text-4xl font-extrabold">{placa}</h1>
      <p className="mt-4 max-w-prose">La consulta de reportes todavía no está conectada a una base de datos. Esta página no indica si el vehículo tiene o no reportes.</p>
    </section>
  );
}
