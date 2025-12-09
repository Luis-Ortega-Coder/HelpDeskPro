"use client";

import Link from "next/link";
import { useAuth } from "@/src/context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-[#111827] flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center space-y-6">

        <h1 className="text-4xl font-bold text-white">HelpDeskPro</h1>
        <p className="text-gray-400 text-lg">
          Sistema de soporte técnico con clientes y agentes
        </p>

        {!user && (
          <div className="flex flex-col gap-4 mt-8">
            <Link
              href="/auth/login"
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition"
            >
              Login
            </Link>
            
          </div>
        )}

        {/* Si hay usuario */}
        {user && (
          <div className="space-y-3 mt-6">
            <p className="text-gray-300">
              Bienvenido, <span className="text-blue-400">{user.name}</span>
            </p>

            {user.role === "client" && (
              <Link
                href="/client"
                className="block py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition"
              >
                Ir al Panel de Cliente
              </Link>
            )}

            {user.role === "agent" && (
              <Link
                href="/agent"
                className="block py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white transition"
              >
                Ir al Panel de Agente
              </Link>
            )}
          </div>
        )}

        <footer className="text-gray-500 text-xs pt-6">
          HelpDeskPro © {new Date().getFullYear()}
        </footer>
      </div>
    </main>
  );
}
