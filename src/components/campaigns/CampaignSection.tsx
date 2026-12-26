import type { CampaignItemData } from "@/types";
import { CampaignItem } from "./CampaignItem";

interface CampaignSectionProps {
  campaigns: CampaignItemData[];
}

export function CampaignSection({ campaigns }: CampaignSectionProps) {
  const activeCampaigns = campaigns.filter((campaign) => campaign.active);

  if (activeCampaigns.length === 0) {
    return null;
  }

  return (
    <section aria-label="Campaigns" className="mt-7 w-full px-4 sm:px-5">
      <h2 className="mb-2.5 px-1 text-xs font-medium uppercase tracking-[0.04em] text-foreground-muted">
        Campaigns
      </h2>
      <div className="space-y-2.5">
        {activeCampaigns.map((campaign) => (
          <CampaignItem key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </section>
  );
}
