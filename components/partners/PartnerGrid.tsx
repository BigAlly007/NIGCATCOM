import Image from "next/image";
import type { Partner } from "@/content/types";

/** Full partner detail: logo (once approved), name, role and status, in a flat
 *  grid with thin borders and no shadows. A logo shows only when logoApproved is
 *  set in content/partners.ts, i.e. the partner has given permission. */
export function PartnerGrid({ partners }: { partners: Partner[] }) {
  return (
    <ul data-reveal-stagger className="grid border-t border-l border-rule sm:grid-cols-2 lg:grid-cols-4">
      {partners.map((p) => (
        <li key={p.name} className="flex flex-col border-r border-b border-rule bg-card p-6 transition-colors duration-300 hover:bg-surface">
          {p.logoApproved && p.logo && (
            <div className="mb-6 flex h-14 items-center">
              <Image src={p.logo} alt="" width={200} height={56} className="h-full w-auto max-w-[180px] object-contain" />
            </div>
          )}
          <p className="text-[1.15rem] font-medium leading-snug text-ink">{p.name}</p>
          <p className="mt-2 text-[0.95rem] text-muted">{p.role}</p>
          <p className="mt-auto pt-6">
            <span className="inline-block rounded-tag border border-accent/40 px-2 py-0.5 text-[0.78rem] font-semibold text-accent">{p.status}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
