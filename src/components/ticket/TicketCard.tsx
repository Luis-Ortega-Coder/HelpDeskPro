// src/components/ticket/TicketCard.tsx
"use client";
import React from "react";
import { ITicket } from "@/src/utils/types";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import Link from "next/link";

export const TicketCard: React.FC<{ ticket: ITicket }> = ({ ticket }) => {
  const statusColor =
    ticket.status === "open"
      ? "#fbbf24" // amarillo
      : ticket.status === "in_progress"
      ? "#60a5fa" // azul
      : ticket.status === "resolved"
      ? "#34d399" // verde
      : "#9ca3af"; // closed o cualquier otro

  return (
    <Card className="mb-3">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div>
          <h3 style={{ margin: 0 }}>{ticket.title}</h3>
          <p style={{ margin: 0, fontSize: 13 }}>
            {ticket.description.slice(0, 120)}
            {ticket.description.length > 120 ? "..." : ""}
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <Badge
            color={
              ticket.priority === "high"
                ? "#fb7185"
                : ticket.priority === "medium"
                ? "#f59e0b"
                : "#34d399"
            }
          >
            {ticket.priority}
          </Badge>

          <div style={{ marginTop: 8 }}>
            <Badge>{ticket.status}</Badge>
          </div>

          <div style={{ marginTop: 8, fontSize: 12 }}>
            {ticket.createdAt ? new Date(ticket.createdAt).toLocaleString() : ""}
          </div>

          <div style={{ marginTop: 8 }}>
            <Link
              href={`/tickets/${ticket.id}`}
              style={{ textDecoration: "underline" }}
            >
              Ver detalle
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
};
