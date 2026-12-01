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
  const bg = surface === "surface" ? "bg-[#1A1B1D]" : "bg-[#131314]";
  return (
    <div
      className={`${bg} border border-[#374151] rounded-[4px] p-6 ${className}`}
    >
      {children}
    </div>
  );
}
