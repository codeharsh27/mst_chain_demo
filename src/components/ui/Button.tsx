"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const CTA_SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<=>?";

function extractText(node: React.ReactNode): string | null {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    const parts = node.map(extractText);
    if (parts.every((p) => p !== null)) {
      return parts.join("");
    }
  }
  return null;
}

export function PixelArrow({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Crisp pixel-dot diagonal up-right arrow */}
      <rect x="6" y="3" width="2" height="2" rx="0.4" />
      <rect x="8.5" y="3" width="2" height="2" rx="0.4" />
      <rect x="11" y="3" width="2" height="2" rx="0.4" />
      <rect x="11" y="5.5" width="2" height="2" rx="0.4" />
      <rect x="11" y="8" width="2" height="2" rx="0.4" />
      <rect x="8.5" y="5.5" width="2" height="2" rx="0.4" />
      <rect x="6" y="8" width="2" height="2" rx="0.4" />
      <rect x="3.5" y="10.5" width="2" height="2" rx="0.4" />
    </svg>
  );
}

interface BrandButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  tone?: "light" | "dark";
  size?: "compact" | "default" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode;
}

export function BrandButton({
  children,
  href,
  external = false,
  tone = "light",
  size = "default",
  className = "",
  onClick,
  type = "button",
  icon,
}: BrandButtonProps) {
  const labelText = extractText(children);
  const [displayText, setDisplayText] = useState(labelText ?? "");
  const rafRef = useRef<number>(0);

  useEffect(() => {
    setDisplayText(labelText ?? "");
  }, [labelText]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (!labelText) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const startTime = performance.now();
    const duration = 360;
    let lastTick = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      if (now - lastTick >= 28 || progress === 1) {
        lastTick = now;
        const resolvedCount = Math.floor(progress * labelText.length);

        const next = labelText
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < resolvedCount) return char;
            return CTA_SCRAMBLE_CHARS[
              Math.floor(Math.random() * CTA_SCRAMBLE_CHARS.length)
            ];
          })
          .join("");

        setDisplayText(next);
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(labelText);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (labelText) setDisplayText(labelText);
  };

  const sizeConfig = {
    compact: {
      outer: "h-[40px] pl-4 pr-[46px] text-[12px]",
      box: "w-[32px] group-hover/btn:w-[calc(100%-6px)] group-active/btn:w-[calc(100%-6px)]",
      iconWrap: "w-[32px] right-[3px]",
    },
    default: {
      outer: "h-[48px] pl-5 pr-[56px] text-[13px]",
      box: "w-[40px] group-hover/btn:w-[calc(100%-6px)] group-active/btn:w-[calc(100%-6px)]",
      iconWrap: "w-[40px] right-[3px]",
    },
    lg: {
      outer: "h-[54px] pl-6 pr-[64px] text-[14px]",
      box: "w-[46px] group-hover/btn:w-[calc(100%-6px)] group-active/btn:w-[calc(100%-6px)]",
      iconWrap: "w-[46px] right-[3px]",
    },
  }[size];

  const surfaceClass =
    tone === "dark"
      ? "theme-keep-dark bg-[#18191C] text-[#ffffff] border border-white/20 hover:border-[#e22b35]"
      : "bg-[#ffffff] text-[#131314] border border-[#131314]/25 hover:border-[#e22b35] shadow-xs";

  const baseClass = `group/btn relative inline-flex items-center justify-between overflow-hidden rounded-[10px] font-semibold tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35] ${sizeConfig.outer} ${surfaceClass} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-[3px] bottom-[3px] right-[3px] rounded-[7px] bg-[#e22b35] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${sizeConfig.box}`}
      />
      <span
        className={`relative z-10 transition-colors duration-300 ${
          tone === "dark" ? "text-[#ffffff]" : "text-[#131314] group-hover/btn:text-[#ffffff] group-active/btn:text-[#ffffff]"
        }`}
      >
        {labelText ? (
          <span className="relative inline-block">
            <span aria-hidden="true" className="invisible">
              {labelText}
            </span>
            <span className="absolute inset-0 flex items-center whitespace-nowrap">
              {displayText}
            </span>
          </span>
        ) : (
          children
        )}
      </span>
      <span
        aria-hidden="true"
        className={`theme-keep-dark pointer-events-none absolute top-[3px] bottom-[3px] z-10 flex items-center justify-center text-[#ffffff] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${sizeConfig.iconWrap}`}
      >
        {icon ?? <PixelArrow className="w-3.5 h-3.5" />}
      </span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={baseClass}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={href}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={baseClass}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={baseClass}
    >
      {inner}
    </button>
  );
}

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
