// src/components/ticket/TicketDetail.tsx
"use client";
import React, { useEffect, useState } from "react";
import { ITicket, IComment } from "@/src/utils/types";
import { getTicketById, updateTicket } from "@/src/services/ticket.service";
import { getComments, createComment } from "@/src/services/comment.service";
import { Button } from "@/src/components/ui/Button";
import { useAuth } from "@/src/context/AuthContext";

export const TicketDetail: React.FC<{ ticketId: number }> = ({ ticketId }) => {
  const [ticket, setTicket] = useState<ITicket | null>(null);
  const [comments, setComments] = useState<IComment[]>([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const load = async () => {
    const t = await getTicketById(ticketId);
    setTicket(t);
    const c = await getComments(ticketId);
    setComments(c);
  };

  useEffect(()=> { load(); }, [ticketId]);

  const handleComment = async () => {
    if (!msg.trim() || !user) return;
    setLoading(true);
    try {
      await createComment({ ticketId, authorId: user.id!, message: msg });
      setMsg("");
      const c = await getComments(ticketId);
      setComments(c);
    } catch (e) {
      // handle
    } finally { setLoading(false); }
  };

  const changeStatus = async (status: any) => {
    if (!ticket) return;
    setLoading(true);
    try {
      await updateTicket(ticket.id!, { status });
      await load();
    } catch (e) {}
    finally { setLoading(false); }
  };

  return (
    <div>
      {!ticket ? <div>Cargando ticket...</div> : (
        <div>
          <h2>{ticket.title}</h2>
          <p>{ticket.description}</p>
          <div>Estado: {ticket.status}</div>
          <div>Prioridad: {ticket.priority}</div>
          <div style={{ marginTop: 8 }}>
            {user?.role === "agent" && (
              <>
                <Button onClick={()=>changeStatus("in_progress")}>Marcar en progreso</Button>{" "}
                <Button onClick={()=>changeStatus("resolved")}>Marcar resuelto</Button>{" "}
                <Button onClick={()=>changeStatus("closed")}>Cerrar</Button>
              </>
            )}
          </div>

          <hr style={{ margin: "12px 0" }} />

          <h3>Comentarios</h3>
          <div>
            {comments.map(c => (
              <div key={c.id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
                <strong>{c.authorName || "Usuario"}</strong> <em style={{ fontSize: 12 }}>{new Date(c.createdAt||"").toLocaleString()}</em>
                <p>{c.message}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 8 }}>
            <textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Escribe tu comentario..." />
            <div style={{ marginTop: 8 }}>
              <Button onClick={handleComment} disabled={loading || !user}>{loading ? "Enviando..." : "Enviar comentario"}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
