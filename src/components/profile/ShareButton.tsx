"use client";

import { useState } from "react";
import { Check, Share } from "lucide-react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={copied ? "Link copied" : "Share profile link"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(255,255,255,0.85)] bg-[var(--glass-bg-elevated)] text-foreground-secondary backdrop-blur-[20px] backdrop-saturate-[180%] [box-shadow:var(--glass-highlight),0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-[180ms] ease-[var(--ease-ios)] hover:bg-surface active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {copied ? (
        <Check className="h-4 w-4 text-success" strokeWidth={1.75} />
      ) : (
        <Share className="h-4 w-4" strokeWidth={1.75} />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Profile link copied to clipboard" : ""}
      </span>
    </button>
  );
}
