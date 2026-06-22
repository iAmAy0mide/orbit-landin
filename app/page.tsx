import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { OrbitDivider } from "@/components/OrbitDivider";
import { Problem } from "@/components/Problem";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { WaitlistCTA } from "@/components/WaitlistCTA";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <OrbitDivider />
        <Problem />
        <OrbitDivider />
        <Features />
        <OrbitDivider />
        <Pricing />
        <OrbitDivider />
        <Testimonials />
        <WaitlistCTA />
      </main>
      <SiteFooter />
    </>
  );
}
