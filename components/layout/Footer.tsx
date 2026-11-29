import Link from "next/link";
import { footerColumns, names, requestPresentation, secretariat, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PendingMark } from "@/components/ui/PendingMark";
import { TextLink } from "@/components/ui/TextLink";
import { isLive } from "@/lib/publish";
import { Logo } from "./Header";

/** Footer from the "Portfolio Single" template: dark band, logo with description
 *  on top, a divider, then link columns. The template's newsletter column is the
 *  project secretariat here; the design guide rules out a newsletter signup. */
export function Footer() {
  const contact = [
    { label: "Email", value: secretariat.email, href: secretariat.email && `mailto:${secretariat.email}` },
    { label: "Phone", value: secretariat.phone, href: secretariat.phone && `tel:${secretariat.phone.replace(/\s/g, "")}` },
  ].filter((item) => item.value !== null || !isLive);

  return (
    <footer data-tone="dark" className="border-t border-white/10 bg-forest text-white">
      <Container>
        <div className="flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-[100px]">
          <Logo tone="light" />
          <p className="max-w-[553px] text-[1rem] leading-[1.9] text-rule">{site.description}</p>
        </div>

        <div className="grid gap-14 border-t border-white/20 py-16 sm:grid-cols-2 lg:grid-cols-[262fr_167fr_417fr] lg:gap-[150px] lg:py-[120px]">
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="text-[20px] leading-[22px] font-bold text-white">{col.heading}</h2>
              <div className="mt-10 flex gap-[60px]">
                {col.lists.map((list, i) => (
                  <ul key={i} className="space-y-[22px]">
                    {list.map((link) => (
                      <li key={link.href + link.label}>
                        <Link href={link.href} className="text-[18px] leading-[20px] text-rule transition-colors hover:text-sun">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </nav>
          ))}

          <div>
            <h2 className="text-[20px] leading-[22px] font-bold text-white">Project secretariat</h2>
            <address className="mt-10 not-italic">
              <p className="text-[18px] leading-[1.9] text-rule">{secretariat.address ?? <PendingMark label="Awaiting sponsor" tone="dark" />}</p>
              <dl className="mt-4 space-y-2">
                {contact.map((item) => (
                  <div key={item.label} className="flex flex-wrap items-baseline gap-x-3">
                    <dt className="w-14 text-subtle">{item.label}</dt>
                    <dd>
                      {item.value === null ? (
                        <PendingMark label="Awaiting sponsor" tone="dark" />
                      ) : item.href ? (
                        <a href={item.href} className="text-rule underline-offset-4 hover:text-sun hover:underline">
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </address>
            <div className="mt-8">
              <TextLink href={requestPresentation.href} tone="dark" size="md">
                {requestPresentation.label}
              </TextLink>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/20 py-8 text-[0.88rem] text-subtle sm:flex-row sm:justify-between">
          <p>
            © {site.copyrightYear} {names.legalName}
          </p>
          <p>
            Developed and maintained by{" "}
            <a
              href="https://www.cyberdataautomations.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white underline decoration-sun/60 decoration-2 underline-offset-4 transition-colors hover:text-sun hover:decoration-sun"
            >
              Cyberdata Automations Ltd
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
