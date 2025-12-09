// src/app/api/comments/[ticketId]/route.ts
import { NextResponse } from "next/server";
import { getPool } from "@/src/lib/db";

export async function GET(req: Request, { params }: any) {
  try {
    const ticketId = Number(params.ticketId);
    if (!ticketId) return NextResponse.json({ error: "Invalid ticketId" }, { status: 400 });

    const pool = getPool();
    const [rows]: any = await pool.query(
      `SELECT c.*, u.name as authorName FROM comments c JOIN users u ON u.id = c.authorId WHERE c.ticketId = ? ORDER BY c.createdAt ASC`,
      [ticketId]
    );

    return NextResponse.json(rows);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
