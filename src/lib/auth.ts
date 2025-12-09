// src/lib/auth.ts
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import type { IncomingHttpHeaders } from "http";

const JWT_SECRET = process.env.JWT_SECRET || "change_this";

export function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

export function getTokenFromHeaders(headers: Headers | IncomingHttpHeaders | null | undefined) {
  if (!headers) return null;
  // Next.js route handlers get request.headers (Headers), not Node headers
  const authHeader = (headers as any).get ? (headers as any).get("authorization") : (headers as any).authorization;
  if (!authHeader) return null;
  const parts = authHeader.split(" ");
  if (parts.length !== 2) return null;
  return parts[1];
}

export function requireAuth(headers: Headers | IncomingHttpHeaders | null | undefined) {
  const token = getTokenFromHeaders(headers);
  if (!token) return null;
  const payload = verifyToken(token as string);
  return payload;
}
