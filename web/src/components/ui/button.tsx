import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "signal";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide uppercase text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary: "bg-purple text-white hover:bg-purple-strong",
  outline: "border border-purple text-purple-ink hover:bg-purple/10",
  ghost: "text-mist hover:text-white",
  signal: "bg-signal text-black hover:brightness-110",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3",
  lg: "px-7 py-4 text-sm",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
