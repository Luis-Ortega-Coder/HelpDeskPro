// src/app/api/comments/route.ts
import { NextResponse } from "next/server";
import { getPool } from "@/src/lib/db";
import { sendMail } from "@/src/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { ticketId, authorId, message } = body;
    if (!ticketId || !authorId || !message) {
      return NextResponse.json({ error: "ticketId, authorId and message required" }, { status: 400 });
    }

    const pool = getPool();
    const [result]: any = await pool.query(
      "INSERT INTO comments (ticketId, authorId, message) VALUES (?, ?, ?)",
      [ticketId, authorId, message]
    );

    // Obtener datos ticket + cliente para enviar notificación si el autor es agent
    const [ticketRows]: any = await pool.query(
      "SELECT t.title, u.email as clientEmail FROM tickets t JOIN users u ON u.id = t.createdBy WHERE t.id = ?",
      [ticketId]
    );
    const ticket = ticketRows[0];

    // Si el comentario lo hizo un agent, enviar email al cliente
    const [authorRows]: any = await pool.query("SELECT role, name FROM users WHERE id = ?", [authorId]);
    const author = authorRows[0];

    if (author && author.role === "agent" && ticket && ticket.clientEmail) {
      await sendMail({
        to: ticket.clientEmail,
        subject: `Respuesta en tu ticket: ${ticket.title}`,
        text: `${author.name} ha respondido a tu ticket: ${message}`,
      });
    }

    return NextResponse.json({ id: result.insertId, ticketId, authorId, message });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
