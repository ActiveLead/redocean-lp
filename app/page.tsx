import Hero from "@/components/Hero";
import Section01Flooded from "@/components/sections/Section01Flooded";
import Section02Storm from "@/components/sections/Section02Storm";
import Section03Iceberg from "@/components/sections/Section03Iceberg";
import Section04Crash from "@/components/sections/Section04Crash";
import Section05Pirates from "@/components/sections/Section05Pirates";
import Section06Compass from "@/components/sections/Section06Compass";
import Section07RedToBlue from "@/components/sections/Section07RedToBlue";
import Section08Treasure from "@/components/sections/Section08Treasure";
import Section09Crew from "@/components/sections/Section09Crew";
import Section10Anchor from "@/components/sections/Section10Anchor";
import SectionFinalCTA from "@/components/sections/SectionFinalCTA";
import StickyCTA from "@/components/StickyCTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Hero />
      <Section01Flooded />
      <Section02Storm />
      <Section03Iceberg />
      <Section04Crash />
      <Section05Pirates />
      <Section06Compass />
      <Section07RedToBlue />
      <Section08Treasure />
      <Section09Crew />
      <Section10Anchor />
      <SectionFinalCTA />
      <Footer />
      <StickyCTA />
    </main>
  );
}
