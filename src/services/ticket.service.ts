// src/services/ticket.service.ts
import api from "@/src/lib/apiClient";
import { ITicket } from "@/src/utils/types";

export async function getTickets(params?: { userId?: number; status?: string; priority?: string }) {
  const res = await api.get("/tickets", { params });
  return res.data as ITicket[];
}

export async function getTicketById(id: number) {
  const res = await api.get(`/tickets/${id}`);
  return res.data as ITicket;
}

export async function createTicket(payload: Partial<ITicket>) {
  const res = await api.post("/tickets", payload);
  return res.data as ITicket;
}

export async function updateTicket(id: number, payload: Partial<ITicket>) {
  const res = await api.put(`/tickets/${id}`, payload);
  return res.data;
}
