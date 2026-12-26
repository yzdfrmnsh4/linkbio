export interface AvailabilityConfig {
  enabled: boolean;
  label: string;
}

export interface SiteConfig {
  name: string;
  brand: string;
  role: string;
  tagline: string;
  bannerImage: string | null;
  bannerAlt: string;
  avatarImage: string | null;
  avatarAlt: string;
  availability: AvailabilityConfig;
  footer: {
    brand: string;
    copyright: string;
    note?: string;
  };
}

export type SocialPlatform =
  | "whatsapp"
  | "tiktok"
  | "instagram"
  | "github"
  | "portfolio";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  description: string;
  url: string | null;
  priority?: "primary" | "default";
}

export interface CampaignItemData {
  id: string;
  title: string;
  description: string;
  logo: string | null;
  logoAlt?: string;
  url: string | null;
  active: boolean;
}
