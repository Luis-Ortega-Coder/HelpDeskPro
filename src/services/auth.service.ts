// src/services/auth.service.ts
import api from "@/src/lib/apiClient";
import { IUser } from "@/src/utils/types";

export async function loginApi(email: string, password: string): Promise<{ token: string; user: IUser }> {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
}

export async function registerApi(payload: { name: string; email: string; password: string; role?: string }) {
  const res = await api.post("/auth/register", payload);
  return res.data;
}
