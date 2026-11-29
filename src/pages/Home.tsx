import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import { Section } from "@/components/Section";
import AboutSection from "@/components/AboutSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import WorksSection from "@/components/WorksSection";
import BlogSection from "@/components/BlogSection";
import AccessSection from "@/components/AccessSection";
import Footer from "@/components/Footer";
import { SECTION_IDS } from "@/constants/sectionIds";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <HeroSection />

      <Section id={SECTION_IDS.about} bg="bg-[#FAF7F2]" className="py-20">
        <AboutSection />
      </Section>

      <Section id={SECTION_IDS.activities} bg="bg-white" className="py-20">
        <ActivitiesSection />
      </Section>

      <Section id={SECTION_IDS.works} bg="bg-[#FAF7F2]" className="py-20">
        <WorksSection />
      </Section>

      <Section id={SECTION_IDS.blog} bg="bg-[#EAECF2]">
        <BlogSection />
      </Section>

      <Section id={SECTION_IDS.access} bg="bg-[#FAF7F2]" className="py-20">
        <AccessSection />
      </Section>

      <Section bg="bg-[#1A1A1A]" className="py-20">
        <Footer />
      </Section>
    </div>
  );
}
