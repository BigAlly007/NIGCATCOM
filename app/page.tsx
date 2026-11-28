import { partners } from "@/content/partners";
import { headlineStats, impactStats } from "@/content/stats";
import { About } from "@/components/home/About";
import { Chain } from "@/components/home/Chain";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { Impact } from "@/components/home/Impact";
import { InvestorCta } from "@/components/home/InvestorCta";
import { LatestNews } from "@/components/home/LatestNews";
import { Management } from "@/components/home/Management";
import { Partners } from "@/components/home/Partners";
import { Pillars } from "@/components/home/Pillars";
import { Projects } from "@/components/home/Projects";
import { Results } from "@/components/home/Results";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { publishedNews } from "@/lib/publish";

export default function Home() {
  return (
    <>
      <Header current="/" />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Chain />
        <Results stats={headlineStats} />
        <Pillars />
        <Partners partners={partners} />
        <Management />
        <Impact stats={impactStats} />
        <LatestNews posts={publishedNews} />
        <Gallery />
        <InvestorCta />
      </main>
      <Footer />
    </>
  );
}
