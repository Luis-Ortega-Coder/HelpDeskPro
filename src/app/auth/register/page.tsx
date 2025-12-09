"use client";

import React, { useState } from "react";
import { registerSchema } from "@/src/utils/validators";
import { registerApi } from "@/src/services/auth.service";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button";

export default function RegisterPage() {
  const { login, user } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"client" | "agent">("client");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // --- SE QUITÓ EL USEEFFECT QUE REDIRIGÍA POR ROL ---

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);

    const parsed = registerSchema.safeParse({ name, email, password, role });
    if (!parsed.success) {
      setErr(parsed.error.issues.map(x => x.message).join(", "));
      return;
    }

    setLoading(true);

    try {
      const { token, user } = await registerApi({ name, email, password, role });
      login(token, user);

      // Redirige según rol recién creado
      router.push(user.role === "agent" ? "/agent" : "/client");
    } catch (error: any) {
      setErr(error?.response?.data?.error || "Error al registrarse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#111827] px-4">
      <div className="bg-[#1f2937] w-full max-w-2xl rounded-2xl shadow-xl p-10">
        <div className="flex justify-start mb-4">
          <Link href="/agent">
            <Button variant="secondary">← Volver al menú</Button>
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Crear Cuenta
        </h1>

        {err && <p className="text-red-400 mb-3 text-sm">{err}</p>}

        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="text-gray-300">Nombre</label>
            <input
              className="w-full mt-1 px-4 py-3 rounded-lg bg-[#374151] text-white outline-none"
              placeholder="Tu nombre"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-gray-300">Email</label>
            <input
              className="w-full mt-1 px-4 py-3 rounded-lg bg-[#374151] text-white outline-none"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-gray-300">Rol</label>
            <select
              className="w-full mt-1 px-4 py-3 rounded-lg bg-[#374151] text-white outline-none"
              value={role}
              onChange={e => setRole(e.target.value as any)}
            >
              <option value="client">Cliente</option>
              <option value="agent">Agente</option>
            </select>
          </div>

          <div>
            <label className="text-gray-300">Password</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-3 rounded-lg bg-[#374151] text-white outline-none"
              placeholder="********"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg"
            disabled={loading}
          >
            {loading ? "Creando..." : "Crear Cuenta"}
          </Button>
        </form>
      </div>
    </div>
  );
}
