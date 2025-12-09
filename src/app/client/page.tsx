"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import { getTickets } from "@/src/services/ticket.service";
import { NewTicketForm } from "@/src/components/ticket/NewTicketForm";
import { TicketCard } from "@/src/components/ticket/TicketCard";
import { Button } from "@/src/components/ui/Button";

export default function ClientPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Verificar sesión + cargar tickets
  useEffect(() => {
    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (user.role !== "client") {
      router.push("/");
      return;
    }

    loadTickets();
  }, [user]);

  // 🔹 Cargar tickets del usuario
  const loadTickets = async () => {
    try {
      if (!user?.id) return;

      const data = await getTickets({ userId: user.id });
      setTickets(data);
    } catch {
      console.log("Error al cargar tickets");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Cerrar sesión
  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#111827] px-4 py-10 text-[#969696]">
      <div className="max-w-4xl mx-auto space-y-10">

        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Panel del Cliente</h1>

          <Button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            Cerrar sesión
          </Button>
        </div>

        {/* 🟦 Crear Ticket */}
        <div className="bg-[#1f2937] p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Crear nuevo ticket</h2>

          {user && user.id ? (
            <NewTicketForm userId={user.id} onCreated={loadTickets} />
          ) : (
            <p className="text-red-400">Cargando usuario...</p>
          )}
        </div>

        {/* 🟦 Mis Tickets */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Mis Tickets</h2>

          {loading && <p className="text-gray-400">Cargando...</p>}

          {!loading && tickets.length === 0 && (
            <p className="text-gray-500">Aún no has creado tickets.</p>
          )}

          <div className="grid gap-4">
            {tickets.map((t) => (
              <TicketCard key={t.id} ticket={t} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
