"use client";
import React, { useState } from "react";
import { createTicketSchema } from "@/src/utils/validators";
import api from "@/src/lib/apiClient";
import { Button } from "@/src/components/ui/Button";

type Props = { userId: number; onCreated?: () => void };

export const NewTicketForm: React.FC<Props> = ({ userId, onCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validación con Zod
    const parsed = createTicketSchema.safeParse({ title, description, priority });
    if (!parsed.success) {
      // parsed.error.issues contiene los mensajes correctos en Zod
      const messages = parsed.error.issues.map((issue) => issue.message).join(", ");
      setError(messages);
      return;
    }

    setLoading(true);
    try {
      await api.post("/tickets", { title, description, priority, createdBy: userId });
      setTitle("");
      setDescription("");
      setPriority("medium");
      onCreated?.();
    } catch (err: any) {
      setError(err?.response?.data?.error || "Error creando ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}

      <div style={{ marginBottom: 8 }}>
        <input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-3 py-2 rounded bg-[#374151] text-black"
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <textarea
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full px-3 py-2 rounded bg-[#374151] text-black"
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as any)}
          className="px-3 py-2 rounded bg-[#374151] text-black"
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Creando..." : "Crear Ticket"}
      </Button>
    </form>
  );
};
