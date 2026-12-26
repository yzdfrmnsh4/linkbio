import type { ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  variant?: "surface" | "pill";
  className?: string;
}

/**
 * Selective Liquid Glass surface aligned with DESIGN_SYSTEM.md.
 * Use sparingly on layered controls/pills over imagery or transitions.
 */
export function GlassSurface({
  children,
  variant = "surface",
  className = "",
}: GlassSurfaceProps) {
  const variantClasses =
    variant === "pill"
      ? "rounded-full bg-[var(--glass-bg-elevated)] border border-[rgba(255,255,255,0.85)] shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
      : "rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-[var(--glass-shadow)]";

  return (
    <div
      className={`backdrop-blur-[20px] backdrop-saturate-[180%] [box-shadow:var(--glass-highlight),var(--glass-shadow)] ${variantClasses} ${className}`}
    >
      {children}
    </div>
  );
}
