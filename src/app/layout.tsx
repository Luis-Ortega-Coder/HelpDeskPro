// src/app/layout.tsx
import "./global.css";

import React from "react";
import { AuthProvider } from "@/src/context/AuthContext";

export const metadata = {
  title: "HelpDeskPro",
  description: "Sistema de tickets",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ background: "#111827", minHeight: "100vh" }}>
        <AuthProvider>
          <div style={{ maxWidth: 1000, margin: "0 auto", padding: 16 }}>
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
