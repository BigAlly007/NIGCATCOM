import Image from "next/image";
import { partnersIntro } from "@/content/home";
import type { Partner } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** Homepage partner marquee: two rows gliding in opposite directions, each card
 *  a logo (where approved) or the name. Pauses on hover; static and wrapped
 *  under reduced motion (globals.css). Roles and status live on /partners. */
export function Partners({ partners }: { partners: Partner[] }) {
  const half = Math.ceil(partners.length / 2);
  const rows = [partners.slice(0, half), partners.slice(half)];

  return (
    <section data-tone="dark" aria-labelledby="partners-heading" className="overflow-hidden bg-forest py-20 text-white lg:py-28">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading id="partners-heading" tone="dark">
          {partnersIntro.heading}
        </SectionHeading>
        <TextLink href="/partners" tone="dark" size="md">
          See each partner&rsquo;s role and status
        </TextLink>
      </Container>

      <div data-marquee className="mt-14 space-y-4 lg:mt-20">
        {rows.map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <ul className={`marquee ${r === 1 ? "marquee-reverse" : ""}`}>
              {[...row, ...row].map((p, i) => (
                <li key={`${p.name}-${i}`} aria-hidden={i >= row.length || undefined} className={i >= row.length ? "marquee-dup" : ""}>
                  <PartnerChip partner={p} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function PartnerChip({ partner }: { partner: Partner }) {
  return (
    <div className="mx-2 flex h-20 min-w-[200px] items-center justify-center rounded-card bg-white px-8">
      {partner.logoApproved && partner.logo ? (
        <Image src={partner.logo} alt={partner.name} width={180} height={48} className="h-11 w-auto max-w-[170px] object-contain" />
      ) : (
        <span className="text-[1rem] font-medium whitespace-nowrap text-ink">{partner.name}</span>
      )}
    </div>
  );
}
