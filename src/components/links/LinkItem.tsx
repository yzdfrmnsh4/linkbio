import { ChevronRight } from "lucide-react";
import type { SocialLink } from "@/types";
import { SocialIcon } from "./SocialIcon";

interface LinkItemProps {
  link: SocialLink;
}

export function LinkItem({ link }: LinkItemProps) {
  const isPrimary = link.priority === "primary";
  const isConfigured = Boolean(link.url);

  const rowContent = (
    <>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
          isPrimary
            ? "bg-white/20 text-white"
            : "bg-background text-foreground-secondary"
        }`}
      >
        <SocialIcon platform={link.id} />
      </div>

      <div className="min-w-0 flex-1">
        <div
          className={`truncate text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] sm:text-[17px] ${
            isPrimary ? "text-white" : "text-foreground"
          }`}
        >
          {link.label}
        </div>
        <div
          className={`mt-0.5 truncate text-[13px] font-normal leading-[1.38] sm:text-[14px] ${
            isPrimary ? "text-white/85" : "text-foreground-muted"
          }`}
        >
          {link.description}
        </div>
      </div>

      {isConfigured ? (
        <ChevronRight
          aria-hidden="true"
          strokeWidth={1.75}
          className={`h-4 w-4 shrink-0 transition-transform duration-[180ms] ease-[var(--ease-ios)] group-hover:translate-x-0.5 ${
            isPrimary ? "text-white/85" : "text-foreground-muted"
          }`}
        />
      ) : (
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
            isPrimary
              ? "bg-white/20 text-white"
              : "bg-background text-foreground-muted"
          }`}
        >
          Soon
        </span>
      )}
    </>
  );

  if (isPrimary) {
    if (!isConfigured || !link.url) {
      return (
        <div
          aria-disabled="true"
          className="flex min-h-[60px] w-full items-center gap-3 rounded-2xl bg-accent px-4 py-3 shadow-[0_6px_18px_rgba(0,122,255,0.22)]"
        >
          {rowContent}
        </div>
      );
    }

    return (
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${link.label} — ${link.description}`}
        className="group flex min-h-[60px] w-full items-center gap-3 rounded-2xl bg-accent px-4 py-3 shadow-[0_6px_18px_rgba(0,122,255,0.22)] transition-all duration-[180ms] ease-[var(--ease-ios)] hover:bg-accent-hover active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {rowContent}
      </a>
    );
  }

  if (!isConfigured || !link.url) {
    return (
      <div
        aria-disabled="true"
        className="flex min-h-[58px] w-full items-center gap-3 px-4 py-3 opacity-75"
      >
        {rowContent}
      </div>
    );
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${link.label} — ${link.description}`}
      className="group flex min-h-[58px] w-full items-center gap-3 px-4 py-3 transition-colors duration-[180ms] ease-[var(--ease-ios)] hover:bg-surface-secondary active:bg-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
    >
      {rowContent}
    </a>
  );
}
