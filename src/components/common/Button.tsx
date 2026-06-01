"use client";

import type { PropsWithChildren } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "dark" | "light" | "outline";

type ButtonProps = PropsWithChildren<{
  href?: string;
  variant?: ButtonVariant;
  className?: string;
}>;

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  dark: "bg-dark text-white hover:bg-primary",
  light: "bg-white text-dark hover:bg-primary hover:text-white",
  outline: "border border-border bg-white text-dark hover:bg-primary hover:text-white",
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition";

  const linkClassName = [base, variantStyles[variant], className].filter(Boolean).join(" ");

  return (
    <Link href={href} className={linkClassName}>
      {children}
      <ArrowRight size={18} aria-hidden />
    </Link>
  );
}
