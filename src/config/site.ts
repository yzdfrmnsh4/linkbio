import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Yazid",
  brand: "Yazid / Yazidcodes",
  role: "Developer • Digital Creator • Tech Enthusiast",
  tagline: "Build. Create. Explore.",
  // Replace with "/images/banner.webp" (or .avif / .jpg) when asset is placed in public/images/
  bannerImage: "/images/banners.jpg",
  bannerAlt: "Yazid digital space banner",
  // Replace with "/images/avatar.webp" (or .avif / .jpg) when portrait is placed in public/images/
  avatarImage: "/images/profile.jpg",
  avatarAlt: "Yazid profile portrait",
  availability: {
    enabled: true,
    label: "Available for projects",
  },
  footer: {
    brand: "Yazid • Yazidcodes",
    copyright: `© ${new Date().getFullYear()} Yazidcodes. All rights reserved.`,
  },
};
