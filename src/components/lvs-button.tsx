import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "ghost" | "accent" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-none border text-[11px] uppercase tracking-[0.22em] transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-40";

const variants: Record<Variant, string> = {
  solid:
    "border-ink bg-ink text-cream hover:bg-transparent hover:text-ink",
  accent:
    "border-accent bg-accent text-accent-foreground hover:bg-transparent hover:text-accent",
  outline:
    "border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-cream",
  light:
    "border-cream/50 bg-transparent text-cream hover:bg-cream hover:text-ink",
  ghost:
    "border-transparent bg-transparent text-ink underline-offset-[6px] hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2.5",
  md: "px-7 py-3.5",
  lg: "px-10 py-4.5",
};

export function buttonClass(
  variant: Variant = "solid",
  size: Size = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({
  variant = "solid",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
};

export function ButtonLink({
  variant = "solid",
  size = "md",
  className,
  ...rest
}: ButtonLinkProps) {
  return <Link className={buttonClass(variant, size, className)} {...rest} />;
}
