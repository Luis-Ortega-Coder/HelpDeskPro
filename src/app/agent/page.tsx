"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import { getTickets, updateTicket } from "@/src/services/ticket.service";
import { TicketCard } from "@/src/components/ticket/TicketCard";
import { Button } from "@/src/components/ui/Button";
import { TicketStatus, Priority, ITicket } from "@/src/utils/types";
import Link from "next/link";

export default function AgentPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [tickets, setTickets] = useState<ITicket[]>([]);
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "">("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (user.role !== "agent" && user.role !== "admin") {
      router.push("/");
      return;
    }

    loadTickets();
  }, [user]);

  const loadTickets = async () => {
    setLoading(true);
    try {
      const data = await getTickets({
        status: statusFilter || undefined,
        priority: priorityFilter || undefined,
      });
      setTickets(data);
    } catch {
      console.log("Error al cargar tickets");
    } finally {
      setLoading(false);
    }
  };

  const assignToMe = async (id: number) => {
    try {
      await updateTicket(id, { assignedTo: user!.id!, status: "in_progress" });
      loadTickets();
    } catch {
      console.log("Error al asignar ticket");
    }
  };

  const changeStatus = async (id: number, status: TicketStatus) => {
    try {
      await updateTicket(id, { status });
      loadTickets();
    } catch {
      console.log("Error al actualizar estado");
    }
  };

  const changePriority = async (id: number, priority: Priority) => {
    try {
      await updateTicket(id, { priority });
      loadTickets();
    } catch {
      console.log("Error al actualizar prioridad");
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  <div className="flex gap-2">
    <Link href="/auth/register" passHref>
      <Button className="bg-blue-600 hover:bg-blue-700">
        Register
      </Button>
    </Link>
  <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700">
    Cerrar sesión
  </Button>
  </div>


  return (
    <main className="min-h-screen bg-[#111827] px-4 py-10 text-[#999]">
      <div className="max-w-5xl mx-auto space-y-10">

        {/* Header y menú */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Panel del Agente</h1>
          <div className="flex gap-2">
            
            <Link href="/auth/register" passHref>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Register
              </Button>
            </Link>
            <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700">
              Cerrar sesión
            </Button>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-[#1f2937] p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-semibold">Filtros</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              className="bg-[#374151] rounded-lg p-2 outline-none"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as TicketStatus | "");
                loadTickets();
              }}
            >
              <option value="">Todos los estados</option>
              <option value="open">open</option>
              <option value="in_progress">in_progress</option>
              <option value="resolved">resolved</option>
              <option value="closed">closed</option>
            </select>

            <select
              className="bg-[#374151] rounded-lg p-2 outline-none"
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value as Priority | "");
                loadTickets();
              }}
            >
              <option value="">Todas las prioridades</option>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Tickets</h2>

          {loading && <p className="text-gray-400">Cargando...</p>}
          {!loading && tickets.length === 0 && <p className="text-gray-500">No hay tickets disponibles.</p>}

          <div className="grid gap-4">
            {tickets.map((t) => (
              <div key={t.id} className="bg-[#1f2937] p-4 rounded-xl shadow">
                <TicketCard ticket={t} />

                <div className="mt-4 flex gap-2 flex-wrap">
                  {!t.assignedTo && (
                    <Button onClick={() => assignToMe(t.id!)} className="bg-green-600 hover:bg-green-700">
                      Asignarme
                    </Button>
                  )}

                  {t.status !== "resolved" && (
                    <Button onClick={() => changeStatus(t.id!, "resolved")} className="bg-blue-600 hover:bg-blue-700">
                      Marcar como Resuelto
                    </Button>
                  )}

                  {t.status !== "closed" && (
                    <Button onClick={() => changeStatus(t.id!, "closed")} className="bg-red-600 hover:bg-red-700">
                      Cerrar Ticket
                    </Button>
                  )}

                  <select
                    value={t.priority}
                    onChange={(e) => changePriority(t.id!, e.target.value as Priority)}
                    className="bg-[#374151] text-white rounded-lg px-2 py-1 outline-none"
                  >
                    <option value="low">low</option>
                    <option value="medium">medium</option>
                    <option value="high">high</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
