import type { SocialLink } from "@/types";

export const socialLinks: SocialLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    description: "Direct chat & inquiries",
    // Configure with "https://wa.me/<phone_number>"
    url: null,
    priority: "primary",
  },
  {
    id: "tiktok",
    label: "TikTok",
    description: "@yaziddev • Coding & tech",
    url: "https://www.tiktok.com/@yaziddev",
  },
  {
    id: "instagram",
    label: "Instagram",
    description: "Personal social presence",
    // Configure with your Instagram profile URL
    url: null,
  },
  {
    id: "github",
    label: "GitHub",
    description: "Code and projects",
    // Configure with your GitHub profile URL
    url: null,
  },
  {
    id: "portfolio",
    label: "Personal Portfolio",
    description: "yazidcodes.id • Personal website",
    url: "https://yazidcodes.id",
  },
];
