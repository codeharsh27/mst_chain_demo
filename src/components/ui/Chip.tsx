import React from "react";

interface ChipProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export function Chip({
  children,
  variant = "primary",
  className = "",
}: ChipProps) {
  const styles =
    variant === "primary"
      ? "bg-[#E22B35] text-[#FFFFFF]"
      : "bg-transparent border border-[#374151] text-[#C6CCCD]";

  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-2 type-label-sm ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
