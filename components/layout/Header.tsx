import Image from "next/image";
import Link from "next/link";
import { names, primaryNav, requestPresentation } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { HeaderShell } from "./HeaderShell";
import { MobileNav } from "./MobileNav";

// Links that open a sub-menu, as the template's chevron link does.
const subMenus: Record<string, { label: string; href: string }[]> = {
  "/projects": [
    { label: "All projects", href: "/projects" },
    { label: "Cross River (CCATCOM)", href: "/projects/ccatcom" },
  ],
};

/** "Header Black" from the template: 138px tall, logo left, six 18px links right
 *  with 32px gaps. Fixed to the top; 132px once scrolled (120px on phones) and matches the
 *  section behind it (green over green, white over white; see HeaderShell). */
/** Pages whose top section is light pass startsLight, so the bar is readable
 *  before the client script measures what is behind it. */
export function Header({ current, startsLight = false }: { current: string; startsLight?: boolean }) {
  return (
    <HeaderShell initialTheme={startsLight ? "light" : "dark"}>
      <Container className="flex h-[120px] items-center justify-between gap-8 transition-[height] duration-300 xl:h-[138px] xl:group-data-[scrolled=true]:h-[132px]">
        <Logo tone="adaptive" priority />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => {
              const sub = subMenus[item.href];
              return (
                <li key={item.href} className="group/item relative">
                  <Link
                    href={item.href}
                    aria-current={item.href === current ? "page" : undefined}
                    className="relative flex min-h-11 items-center gap-1.5 text-[18px] leading-[20px] font-normal text-white transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-sun aria-[current=page]:text-sun group-data-[theme=light]:text-ink group-data-[theme=light]:hover:text-accent group-data-[theme=light]:aria-[current=page]:text-accent"
                  >
                    {item.label}
                    {sub && <ChevronDown />}
                  </Link>
                  {sub && (
                    <ul className="invisible absolute top-full right-0 min-w-56 rounded-tag bg-white py-2 opacity-0 shadow-lg transition-opacity group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100">
                      {sub.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} className="block px-4 py-2.5 text-[16px] text-ink hover:bg-surface">
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <MobileNav items={primaryNav} current={current} cta={requestPresentation} />
      </Container>
    </HeaderShell>
  );
}

function ChevronDown() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1.75 4.4 7 9.6l5.25-5.2" />
    </svg>
  );
}

/** Cattle to Commerce crest with the company wordmark. On green the white
 *  (reversed) crest is used, since the crest's dark greens vanish there; on light
 *  backgrounds the full-colour crest. "adaptive" carries both and lets the fixed
 *  header's data-theme pick one. Both files come from
 *  public/Cattle to Commerce Crest Logo.png with the white background removed. */
export function Logo({ tone = "light", priority = false }: { tone?: "dark" | "light" | "adaptive"; priority?: boolean }) {
  const crest = (src: string, className: string) => (
    <Image src={src} alt="" width={492} height={512} priority={priority} className={`h-14 w-auto shrink-0 sm:h-[72px] ${className}`} />
  );
  const colour =
    tone === "dark" ? "text-ink" : tone === "light" ? "text-white" : "text-white group-data-[theme=light]:text-ink";
  return (
    <Link href="/" aria-label={`${names.company} home`} className={`flex items-center gap-3 transition-colors sm:gap-4 ${colour}`}>
      {tone === "dark" && crest("/logo-crest.png", "")}
      {tone === "light" && crest("/logo-crest-white.png", "")}
      {tone === "adaptive" && (
        <>
          {crest("/logo-crest-white.png", "group-data-[theme=light]:hidden")}
          {crest("/logo-crest.png", "hidden group-data-[theme=light]:block")}
        </>
      )}
      <span className="text-[26px] leading-none font-light sm:text-[32px]">{names.company}</span>
    </Link>
  );
}
