"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { crearCliente } from "@/lib/supabase";
import { normalizarPlaca } from "@/lib/placa";

const supabase = crearCliente();
const campo = "mt-1 w-full rounded-md border-2 border-noche p-3";
const categorias = [["temeraria","Conducción temeraria"],["semaforo","Cruce de semáforo en rojo"],["estacionamiento","Estacionamiento indebido"],["carriles","Invasión de carriles"],["paso_peatonal","Obstrucción de paso peatonal"],["riesgo_peaton","Riesgo con peatones"],["otra","Otra conducta peligrosa"]];
const tipos: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "video/mp4": "mp4", "video/quicktime": "mov" };

export default function Reportar() {
  const [uid, setUid] = useState<string | null | undefined>(undefined);
  const [archivos, setArchivos] = useState<File[]>([]);
  const [reporte, setReporte] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    if (!supabase) return setUid(null);
    supabase.auth.getUser().then(({ data }) => setUid(data.user?.id ?? null));
  }, []);

  async function subir(id: string, lista: File[]) {
    const fallidos: File[] = [];
    let motivo = "";
    for (const a of lista) {
      const { error } = await supabase!.storage.from("evidencias")
        .upload(`${uid}/${id}/${crypto.randomUUID()}.${tipos[a.type]}`, a, { contentType: a.type });
      if (error) { fallidos.push(a); motivo = error.message; }
    }
    setArchivos(fallidos);
    if (fallidos.length) setMensaje(`El reporte se guardó, pero ${fallidos.length} archivo(s) no subieron: ${motivo}`);
    else setListo(true);
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const texto = (n: string) => String(f.get(n) ?? "").trim();
    if (archivos.length > 5 || archivos.some((a) => !tipos[a.type] || a.size > 50 * 1024 * 1024))
      return setMensaje("Máximo 5 archivos JPG, PNG, WEBP, MP4 o MOV, de hasta 50 MB cada uno.");
    setOcupado(true);
    setMensaje("Enviando, no cierres la página…");
    if (reporte) await subir(reporte, archivos);
    else {
      const placa = normalizarPlaca(texto("placa"));
      const fecha = new Date(texto("ocurrido"));
      if (!placa || !(fecha.getTime() <= Date.now())) setMensaje("Revisa la placa y la fecha (no puede ser futura).");
      else {
        const { data, error } = await supabase!.from("reportes").insert({
          placa, ocurrido: fecha.toISOString(), categoria: texto("categoria"), zona: texto("zona"),
          descripcion: texto("descripcion"), testigos: texto("testigos") || null, declara_veraz: f.has("veraz"),
        }).select("id").single();
        if (error) setMensaje(`No se pudo enviar: ${error.message}`);
        else { setReporte(data.id); await subir(data.id, archivos); }
      }
    }
    setOcupado(false);
  }

  if (uid === undefined) return <p className="p-5">Cargando…</p>;
  if (!uid) return <p className="p-5">Para reportar, primero <Link className="underline" href="/cuenta">ingresa a tu cuenta</Link>. En una emergencia llama al 105.</p>;
  if (listo) return <p className="p-5">Reporte recibido. Queda <strong>pendiente de revisión</strong> y no se publica automáticamente.</p>;

  return (
    <form onSubmit={enviar} className="max-w-xl space-y-4 px-5 py-8">
      <h1 className="text-3xl font-extrabold">Reportar un incidente</h1>
      <label className="block">Placa<input name="placa" required maxLength={8} className={campo} /></label>
      <label className="block">Tipo de incidente
        <select name="categoria" required className={campo} defaultValue="">
          <option value="" disabled>Elige una opción</option>
          {categorias.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select></label>
      <label className="block">Fecha y hora<input name="ocurrido" type="datetime-local" required className={campo} /></label>
      <label className="block">Ubicación aproximada (distrito, avenida)<input name="zona" required minLength={3} maxLength={120} className={campo} /></label>
      <label className="block">Qué sucedió<textarea name="descripcion" required minLength={20} maxLength={3000} rows={5} className={campo} /></label>
      <label className="block">Testigos (opcional, solo con su permiso)<input name="testigos" maxLength={500} className={campo} /></label>
      <label className="block">Fotos o videos (hasta 5, 50 MB cada uno)
        <input type="file" multiple accept={Object.keys(tipos).join(",")} className={campo}
          onChange={(e) => setArchivos(Array.from(e.target.files ?? []))} /></label>
      <label className="flex gap-3"><input name="veraz" type="checkbox" required />Declaro que la información es veraz.</label>
      <button disabled={ocupado} className="w-full rounded-md bg-rojo p-3 font-semibold text-white">{reporte ? "Reintentar archivos" : "Enviar reporte"}</button>
      <p role="status">{mensaje}</p>
    </form>
  );
}
