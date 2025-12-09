// src/app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import { getPool } from "@/src/lib/db";
import bcrypt from "bcryptjs";
import { signToken } from "@/src/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, role } = body;
    if (!name || !email || !password) {
      return NextResponse.json({ error: "name, email and password required" }, { status: 400 });
    }

    const pool = getPool();
    // verificar email existente
    const [existingRows]: any = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existingRows.length > 0) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 10);
    const [result]: any = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashed, role === "agent" ? "agent" : "client"]
    );

    const user = { id: result.insertId, name, email, role: role === "agent" ? "agent" : "client" };
    const token = signToken({ id: user.id, role: user.role });

    return NextResponse.json({ token, user });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
