// src/components/ui/Badge.tsx
"use client";
import React from "react";

export const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color }) => {
  const style = {
    background: color || "#e5e7eb",
    padding: "2px 8px",
    borderRadius: 999,
    fontSize: 12,
  };
  return <span style={style}>{children}</span>;
};
