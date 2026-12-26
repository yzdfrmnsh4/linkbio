import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { CampaignItemData } from "@/types";

interface CampaignItemProps {
  campaign: CampaignItemData;
}

export function CampaignItem({ campaign }: CampaignItemProps) {
  const content = (
    <>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-background text-foreground-secondary">
        {campaign.logo ? (
          <Image
            src={campaign.logo}
            alt={campaign.logoAlt ?? campaign.title}
            fill
            sizes="40px"
            className="object-cover"
          />
        ) : (
          <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-semibold leading-[1.3] tracking-[-0.01em] text-foreground">
          {campaign.title}
        </div>
        <div className="mt-0.5 line-clamp-2 text-[13px] font-normal leading-[1.38] text-foreground-muted">
          {campaign.description}
        </div>
      </div>

      {campaign.url && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="h-4 w-4 shrink-0 text-foreground-muted transition-transform duration-[180ms] ease-[var(--ease-ios)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (!campaign.url) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-separator bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        {content}
      </div>
    );
  }

  return (
    <a
      href={campaign.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${campaign.title} — ${campaign.description}`}
      className="group flex items-center gap-3 rounded-2xl border border-separator bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-[180ms] ease-[var(--ease-ios)] hover:bg-surface-secondary active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {content}
    </a>
  );
}
