// src/app/tickets/[id]/page.tsx
"use client";
import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TicketDetail } from "@/src/components/ticket/TicketDetail";

type Props = { params: { id: string } };

export default function TicketPage({ params }: Props) {
  const id = Number(params.id);
  if (!id) return <div>ID inválido</div>;
  return (
    <div>
      <TicketDetail ticketId={id} />
    </div>
  );
}
