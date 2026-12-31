import Link from "next/link";
import Buscador from "@/components/Buscador";

const pasos = [
  ["Reportas", "Describes el incidente y adjuntas pruebas, que se guardan en privado."],
  ["Se revisa", "Un moderador evalúa las pruebas y puede pedirte más información."],
  ["Se publica con su estado", "Solo se muestra lo moderado, sin rostros ni datos personales."],
];
const vacios = [
  ["Reportes recientes", "Todavía no hay reportes moderados."],
  ["Incidentes por zonas", "El mapa aparecerá cuando existan reportes revisados. Solo mostrará zonas, nunca domicilios."],
];

export default function Inicio() {
  return (
    <>
      <section className="grid gap-10 bg-noche px-5 py-14 text-white md:grid-cols-2 md:px-12">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Documenta el riesgo en la vía, con pruebas</h1>
          <p className="mt-4 max-w-prose">Reportes ciudadanos de tránsito, revisados antes de publicarse.</p>
          <Link href="/reportar" className="mt-6 inline-block rounded-md bg-rojo px-6 py-3 font-semibold">Reportar un incidente</Link>
        </div>
        <Buscador />
      </section>
      <p className="border-l-8 border-rojo bg-niebla px-5 py-4">
        Un reporte ciudadano no es una sanción oficial ni prueba por sí solo una infracción.
      </p>
      <dl className="grid grid-cols-2 px-5 py-10 md:px-12">
        {["Reportes recibidos", "Reportes revisados"].map((t) => (
          <div key={t}><dt>{t}</dt><dd className="text-slate-500">Aún sin datos</dd></div>
        ))}
      </dl>
      <div className="grid gap-8 px-5 pb-10 md:grid-cols-2 md:px-12">
        {vacios.map(([t, d]) => (
          <section key={t}><h2 className="text-2xl font-extrabold">{t}</h2>
            <p className="mt-3 border-2 border-dashed border-slate-300 p-6">{d}</p></section>
        ))}
      </div>
      <section id="como-funciona" className="px-5 py-10 md:px-12">
        <h2 className="text-2xl font-extrabold">Cómo funciona</h2>
        <ol className="mt-4 max-w-prose list-decimal space-y-3 pl-5">
          {pasos.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}
        </ol>
      </section>
    </>
  );
}
