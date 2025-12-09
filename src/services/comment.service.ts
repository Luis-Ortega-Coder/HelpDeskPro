// src/services/comment.service.ts
import api from "@/src/lib/apiClient";
import { IComment } from "@/src/utils/types";

export async function createComment(payload: Partial<IComment>) {
  const res = await api.post("/comments", payload);
  return res.data;
}

export async function getComments(ticketId: number) {
  const res = await api.get(`/comments/${ticketId}`);
  return res.data as IComment[];
}
