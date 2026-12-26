import type { SocialLink } from "@/types";
import { LinkItem } from "./LinkItem";

interface LinkListProps {
  links: SocialLink[];
}

export function LinkList({ links }: LinkListProps) {
  const primaryLinks = links.filter((link) => link.priority === "primary");
  const secondaryLinks = links.filter((link) => link.priority !== "primary");

  return (
    <section
      aria-label="Contact and social links"
      className="mt-6 w-full px-4 sm:px-5"
    >
      {primaryLinks.length > 0 && (
        <div className="space-y-2.5">
          {primaryLinks.map((link) => (
            <LinkItem key={link.id} link={link} />
          ))}
        </div>
      )}

      {secondaryLinks.length > 0 && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-separator bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          {secondaryLinks.map((link, index) => (
            <div key={link.id}>
              {index > 0 && (
                <div
                  aria-hidden="true"
                  className="ml-[64px] border-t border-separator"
                />
              )}
              <LinkItem link={link} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
