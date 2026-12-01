import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "link";
  size?: "default" | "compact";
  href?: string;
  external?: boolean;
  darkTextOnSecondary?: boolean;
}

export function Button({
  variant = "primary",
  size = "default",
  href,
  external = false,
  darkTextOnSecondary = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E22B35]";

  const sizeStyles =
    variant === "link"
      ? "p-0"
      : size === "compact"
        ? "h-[46px] px-6 type-label-md"
        : "h-[71px] px-8 sm:px-[48px] type-label-md";

  const variantStyles = {
    primary:
      "bg-[#e22b35] text-[#ffffff] rounded-none hover:bg-[#d6202b] active:bg-[#c01c26]",
    secondary: `bg-transparent border border-[#c6cccd] rounded-none ${
      darkTextOnSecondary
        ? "text-[#000000] hover:bg-black/5"
        : "text-[#ffffff] hover:bg-white/5"
    }`,
    link: "bg-transparent text-[#e22b35] rounded-none underline underline-offset-4 hover:opacity-80 type-link-md",
  };

  const classes = `${baseStyles} ${sizeStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
