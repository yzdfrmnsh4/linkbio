import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/links";
import { campaigns } from "@/config/campaigns";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { LinkList } from "@/components/links/LinkList";
import { CampaignSection } from "@/components/campaigns/CampaignSection";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background">
      <main className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col pb-6 sm:pt-4">
        <ProfileHero config={siteConfig} />

        <LinkList links={socialLinks} />

        <CampaignSection campaigns={campaigns} />

        <footer className="mt-8 px-4 text-center sm:px-5">
          <p className="text-xs font-medium text-foreground-muted">
            {siteConfig.footer.brand}
          </p>
          <p className="mt-1 text-xs text-foreground-muted/80">
            {siteConfig.footer.copyright}
          </p>
        </footer>
      </main>
    </div>
  );
}
