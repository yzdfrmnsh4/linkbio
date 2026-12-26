import Image from "next/image";
import type { SiteConfig } from "@/types";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { ShareButton } from "./ShareButton";

interface ProfileHeroProps {
  config: SiteConfig;
}

export function ProfileHero({ config }: ProfileHeroProps) {
  const initial = config.name.trim().charAt(0).toUpperCase() || "Y";

  return (
    <section aria-label="Profile" className="w-full">
      {/* Banner Container */}
      <div className="relative h-[200px] w-full overflow-hidden sm:h-[220px] sm:rounded-t-3xl">
        {config.bannerImage ? (
          <Image
            src={config.bannerImage}
            alt={config.bannerAlt}
            fill
            priority
            sizes="(max-width: 440px) 100vw, 440px"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#DCE4F0] via-[#E5E5EA] to-[#F2F2F7]"
          />
        )}

        {/* Bottom gradient blend into #F2F2F7 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-background/55 to-background"
        />

        {/* Minimal functional top controls */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 pt-4">
          {config.availability.enabled ? (
            <GlassSurface
              variant="pill"
              className="flex min-h-[34px] items-center gap-2 px-3 py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-success"
              />
              <span className="text-xs font-medium tracking-[0.01em] text-foreground-secondary">
                {config.availability.label}
              </span>
            </GlassSurface>
          ) : (
            <span />
          )}

          <ShareButton />
        </div>
      </div>

      {/* Circular Profile Picture overlapping banner transition */}
      <div className="relative z-10 mx-auto -mt-11 w-fit sm:-mt-12">
        <div className="relative h-[88px] w-[88px] overflow-hidden rounded-full bg-surface ring-[3px] ring-surface shadow-[0_4px_16px_rgba(0,0,0,0.08)] sm:h-24 sm:w-24">
          {config.avatarImage ? (
            <Image
              src={config.avatarImage}
              alt={config.avatarAlt}
              fill
              priority
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <div
              aria-label={config.avatarAlt}
              className="flex h-full w-full items-center justify-center bg-[#E5E5EA] text-2xl font-semibold text-foreground-secondary"
            >
              {initial}
            </div>
          )}
        </div>

        {config.availability.enabled && (
          <span
            aria-hidden="true"
            className="absolute right-1 bottom-1 h-3.5 w-3.5 rounded-full bg-success ring-2 ring-surface"
          />
        )}
      </div>

      {/* Personal Identity */}
      <div className="mt-3 px-4 text-center sm:px-5">
        <h1 className="text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[44px]">
          {config.name}
        </h1>
        <p className="mt-1.5 text-[15px] font-normal leading-[1.45] tracking-[-0.005em] text-foreground-secondary">
          {config.role}
        </p>
        <p className="mt-1 text-[13px] font-normal leading-[1.38] text-foreground-muted sm:text-sm">
          {config.tagline}
        </p>
      </div>
    </section>
  );
}
