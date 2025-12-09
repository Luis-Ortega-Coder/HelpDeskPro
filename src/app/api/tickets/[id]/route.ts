// src/app/api/tickets/[id]/route.ts
import { NextResponse } from "next/server";
import { getPool } from "@/src/lib/db";
import { requireAuth } from "@/src/lib/auth";
import { sendMail } from "@/src/lib/mailer";

export async function GET(req: Request, { params }: any) {
  try {
    const id = Number(params.id);
    if (!id) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const pool = getPool();
    const [rows]: any = await pool.query(
      "SELECT t.*, u.name as createdByName, a.name as assignedToName FROM tickets t LEFT JOIN users u ON u.id = t.createdBy LEFT JOIN users a ON a.id = t.assignedTo WHERE t.id = ?",
      [id]
    );
    if (rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: any) {
  try {
    const id = Number(params.id);
    const body = await req.json();
    const { status, priority, assignedTo } = body;

    const pool = getPool();

    // Actualizar campos permitidos. Validar reglas: solo agent puede cerrar -> backend debe validar JWT & role.
    // Aquí hacemos actualización sin rol; se recomienda validar token y role en producción.

    const updates: string[] = [];
    const paramsArr: any[] = [];

    if (status !== undefined) { updates.push("status = ?"); paramsArr.push(status); }
    if (priority !== undefined) { updates.push("priority = ?"); paramsArr.push(priority); }
    if (assignedTo !== undefined) { updates.push("assignedTo = ?"); paramsArr.push(assignedTo === null ? null : Number(assignedTo)); }

    if (updates.length === 0) return NextResponse.json({ error: "No fields to update" }, { status: 400 });

    const sql = `UPDATE tickets SET ${updates.join(", ")} WHERE id = ?`;
    paramsArr.push(id);
    await pool.query(sql, paramsArr);

    // Obtener ticket actualizado
    const [rows]: any = await pool.query("SELECT t.*, u.email as createdByEmail FROM tickets t LEFT JOIN users u ON u.id = t.createdBy WHERE t.id = ?", [id]);
    const ticket = rows[0];

    // Enviar emails según evento
    if (status === "closed") {
      // enviar mail de cierre al cliente
      if (ticket && ticket.createdByEmail) {
        await sendMail({
          to: ticket.createdByEmail,
          subject: `Ticket ${ticket.title} cerrado`,
          text: `Tu ticket "${ticket.title}" ha sido cerrado.`,
        });
      }
    }

    return NextResponse.json({ message: "Ticket updated" });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
