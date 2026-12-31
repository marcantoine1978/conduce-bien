"use client";
import { useEffect, useState } from "react";
import { crearCliente } from "@/lib/supabase";

const supabase = crearCliente();
const campo = "w-full rounded-md border-2 border-noche p-3";

export default function Cuenta() {
  const [usuario, setUsuario] = useState<string | null>(null);
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUsuario(s?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabase) return <p className="p-5">Faltan las claves en .env.local. Agrégalas y reinicia el servidor.</p>;

  async function enviar(registro: boolean) {
    if (!correo || clave.length < 8) return setMensaje("Escribe tu correo y una contraseña de 8 caracteres o más.");
    setOcupado(true);
    const datos = { email: correo, password: clave };
    const { error } = registro ? await supabase!.auth.signUp(datos) : await supabase!.auth.signInWithPassword(datos);
    setOcupado(false);
    setMensaje(error ? `No se pudo completar: ${error.message}` : registro ? "Revisa tu correo para confirmar la cuenta y luego ingresa." : "");
  }

  return (
    <section className="max-w-sm space-y-3 px-5 py-10">
      <h1 className="text-3xl font-extrabold">Tu cuenta</h1>
      {usuario ? (
        <>
          <p>Ingresaste como {usuario}.</p>
          <button className={campo} onClick={() => supabase.auth.signOut()}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <input className={campo} type="email" autoComplete="email" placeholder="Correo" aria-label="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <input className={campo} type="password" autoComplete="current-password" placeholder="Contraseña" aria-label="Contraseña" value={clave} onChange={(e) => setClave(e.target.value)} />
          <button disabled={ocupado} className="w-full rounded-md bg-noche p-3 font-semibold text-white" onClick={() => enviar(false)}>Ingresar</button>
          <button disabled={ocupado} className={campo} onClick={() => enviar(true)}>Crear cuenta</button>
        </>
      )}
      <p role="status">{mensaje}</p>
    </section>
  );
}
