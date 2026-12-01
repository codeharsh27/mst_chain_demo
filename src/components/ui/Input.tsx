import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="type-label-sm text-[#C6CCCD]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full bg-[#1A1B1D] text-[#ffffff] border border-[#374151] rounded-[4px] p-4 type-body-md placeholder:text-[#9AA3A6] focus:outline-none focus:border-[#e22b35] transition-colors ${className}`}
        {...props}
      />
    </div>
  );
}
