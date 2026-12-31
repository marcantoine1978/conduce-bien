"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { normalizarPlaca } from "@/lib/placa";

export default function Buscador() {
  const router = useRouter();
  const [valor, setValor] = useState("");
  const [error, setError] = useState("");
  return (
    <form className="max-w-sm" onSubmit={(e) => {
      e.preventDefault();
      const placa = normalizarPlaca(valor);
      if (!placa) return setError("Escribe los 6 caracteres de la placa, por ejemplo ABC-123.");
      router.push(`/placa/${placa}`);
    }}>
      <label htmlFor="placa" className="font-semibold">Consulta una placa</label>
      <div className="mt-2 overflow-hidden rounded-lg border-4 border-noche bg-white text-noche">
        <div className="bg-noche py-1 text-center font-extrabold text-white">PERÚ</div>
        <input id="placa" value={valor} maxLength={8} placeholder="ABC-123" autoComplete="off"
          onChange={(e) => { setValor(e.target.value.toUpperCase()); setError(""); }}
          className="w-full py-3 text-center text-5xl font-extrabold placeholder:text-slate-300" />
      </div>
      <button className="mt-3 w-full rounded-md bg-white py-3 font-semibold text-noche">Buscar placa</button>
      <p role="alert" className="mt-2 min-h-6 text-sm">{error}</p>
    </form>
  );
}
