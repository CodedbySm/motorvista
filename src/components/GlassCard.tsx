import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "panel" | "interactive" | "deep";
  as?: "div" | "section" | "article" | "aside";
}

export function GlassCard({
  children,
  className = "",
  variant = "panel",
  as: Component = "div",
}: GlassCardProps) {
  const variantClass =
    variant === "interactive"
      ? "waterglass-card"
      : variant === "deep"
        ? "waterglass-deep"
        : "waterglass-panel";

  return (
    <Component className={`${variantClass} rounded-2xl ${className}`}>
      {children}
    </Component>
  );
}
