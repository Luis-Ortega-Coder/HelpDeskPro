// src/components/ui/Button.tsx
"use client";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

export const Button: React.FC<Props> = ({ children, variant = "primary", size = "md", ...rest }) => {
  const base = "rounded px-3 py-1 inline-flex items-center justify-center";
  const sizeClass = size === "sm" ? "text-sm" : size === "lg" ? "text-lg px-4 py-2" : "text-base";
  const variantClass =
    variant === "primary" ? "bg-blue-600 text-white" : variant === "secondary" ? "bg-gray-200 text-black" : "bg-transparent";
  return (
    <button {...rest} className={`${base} ${sizeClass} ${variantClass}`}>
      {children}
    </button>
  );
};
