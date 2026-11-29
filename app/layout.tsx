import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { site } from "@/content/site";
import { assertPublishable } from "@/lib/content-checks";
import { MotionEngine } from "@/components/motion/MotionEngine";
import { MotionObserver } from "@/components/motion/MotionObserver";
import "./globals.css";

assertPublishable();

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | NIGCATCOM` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${manrope.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh bg-surface">
        {/* Reveal animations hide content only once JS is known to be running. */}
        <script
          dangerouslySetInnerHTML={{
            // Failsafe: if the motion engine has not started within 6s, show everything.
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.add('motion-off')},6000)",
          }}
        />
        <MotionObserver />
        <MotionEngine />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-tag focus:bg-card focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
