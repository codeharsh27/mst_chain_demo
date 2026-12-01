import React from "react";

interface CardProps {
  children: React.ReactNode;
  surface?: "neutral" | "surface";
  className?: string;
}

export function Card({
  children,
  surface = "neutral",
  className = "",
}: CardProps) {
  const bg =
    surface === "surface"
      ? "bg-[#1A1D24]/70"
      : "bg-[#14171C]/65";
  return (
    <div
      className={`${bg} backdrop-blur-xl border border-white/15 rounded-[16px] p-6 ${className}`}
    >
      {children}
    </div>
  );
}
