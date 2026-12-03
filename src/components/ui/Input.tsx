"use client";

import React from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", id, ...props }: InputProps) {
  const { isLight } = useTheme();

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label
          htmlFor={id}
          className={`type-label-sm ${
            isLight ? "text-[#3F4652]" : "text-[#C6CCCD]"
          }`}
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full rounded-[8px] border p-4 type-body-md focus:outline-none focus:border-[#e22b35] transition-colors ${
          isLight
            ? "bg-[#F7F6F2] text-[#111318] border-black/15 placeholder:text-[#6B7280]"
            : "bg-[#1A1B1D] text-[#ffffff] border-[#374151] placeholder:text-[#9AA3A6]"
        } ${className}`}
        {...props}
      />
    </div>
  );
}
