"use client";

import React, { useState } from "react";
import { loginSchema } from "@/src/utils/validators";
import { loginApi } from "@/src/services/auth.service";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button";


export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErr(parsed.error.issues.map(x => x.message).join(", "));
      return;
    }

    setLoading(true);

    try {
      const { token, user } = await loginApi(email, password);
      login(token, user);

      router.push(user.role === "agent" ? "/agent" : "/client");
    } catch (error: any) {
      setErr(error?.response?.data?.error || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#111827] px-4">
      <div className="bg-[#1f2937] w-full max-w-2xl rounded-2xl shadow-xl p-10">

        {/* Botón volver */}
        <div className="flex justify-start mb-4">
          <Link href="/">
            <Button variant="secondary">← Volver al menú</Button>
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Login
        </h1>

        {err && <p className="text-red-400 mb-3 text-sm">{err}</p>}

        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="text-gray-300">Email</label>
            <input
              className="w-full mt-1 px-4 py-3 rounded-lg bg-[#374151] text-black outline-none"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-gray-300">Password</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-3 rounded-lg bg-[#374151] text-black outline-none"
              placeholder="********"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg"
          >
            {loading ? "Entrando..." : "Login"}
          </Button>
        </form>

        <p className="text-gray-400 mt-6 text-center text-sm">
          HelpDeskPro{" "}
        </p>
      </div>
    </div>
  );
}
