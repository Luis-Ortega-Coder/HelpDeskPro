// src/app/api/tickets/route.ts
import { NextResponse } from "next/server";
import { getPool } from "@/src/lib/db";
import { requireAuth } from "@/src/lib/auth";
import { getTokenFromHeaders } from "@/src/lib/auth";

export async function GET(req: Request) {
  try {
    const pool = getPool();
    const url = new URL(req.url);
    const status = url.searchParams.get("status");
    const priority = url.searchParams.get("priority");
    const userId = url.searchParams.get("userId"); // para cliente

    let sql = "SELECT t.*, u.name as createdByName, a.name as assignedToName FROM tickets t LEFT JOIN users u ON u.id = t.createdBy LEFT JOIN users a ON a.id = t.assignedTo WHERE 1=1";
    const params: any[] = [];

    if (userId) {
      sql += " AND t.createdBy = ?";
      params.push(Number(userId));
    }

    if (status) {
      sql += " AND t.status = ?";
      params.push(status);
    }

    if (priority) {
      sql += " AND t.priority = ?";
      params.push(priority);
    }

    sql += " ORDER BY t.createdAt DESC";

    const [rows]: any = await pool.query(sql, params);
    return NextResponse.json(rows);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const pool = getPool();
    const body = await req.json();
    const { title, description, priority, createdBy } = body;

    if (!title || !description || !createdBy) {
      return NextResponse.json({ error: "title, description and createdBy required" }, { status: 400 });
    }

    // crear ticket
    const [result]: any = await pool.query(
      "INSERT INTO tickets (title, description, priority, createdBy) VALUES (?, ?, ?, ?)",
      [title, description, priority || "medium", createdBy]
    );

    const insertId = result.insertId;
    const [rows]: any = await pool.query("SELECT t.*, u.name as createdByName FROM tickets t LEFT JOIN users u ON u.id = t.createdBy WHERE t.id = ?", [insertId]);

    // enviar email al cliente confirmando creación (opcional)
    // sendMail can be called here if desired. We'll not block creation on email.

    return NextResponse.json(rows[0]);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
