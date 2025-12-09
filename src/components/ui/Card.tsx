// src/components/ui/Card.tsx
"use client";
import React from "react";

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const base = { padding: 12, borderRadius: 8, border: "1px solid #e5e7eb", background: "#fff" };
  return <div style={{ ...base, ...(className ? {} : {}) }}>{children}</div>;
};
