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
        ? "h-[44px] px-6 text-[13px] font-semibold"
        : "h-[52px] px-7 text-[14px] font-semibold";

  const variantStyles = {
    primary:
      "bg-[#e22b35] text-[#ffffff] rounded-full hover:bg-[#d6202b] active:bg-[#c01c26]",
    secondary: `bg-white/[0.04] backdrop-blur-md border border-white/20 rounded-full ${
      darkTextOnSecondary
        ? "text-[#000000] hover:bg-black/5"
        : "text-[#ffffff] hover:bg-white/10"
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
