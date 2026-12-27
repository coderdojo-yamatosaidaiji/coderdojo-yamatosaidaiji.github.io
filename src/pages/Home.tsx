import { useEffect } from "react";
import Header from "@/components/Header";
import MainVisualSection from "@/components/MainVisualSection";
import { Section } from "@/components/Section";
import AboutSection from "@/components/AboutSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import WorksSection from "@/components/WorksSection";
import BlogSection from "@/components/BlogSection";
import AccessSection from "@/components/AccessSection";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { SECTION_IDS } from "@/constants/sectionIds";

const SECTION_PADDING = "py-24 md:py-32";

export default function Home() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen w-full">
      <PageMeta path="/" />
      <Header />
      <MainVisualSection />

      <Section id={SECTION_IDS.about} className={SECTION_PADDING}>
        <AboutSection />
      </Section>

      <Section id={SECTION_IDS.activities} className={SECTION_PADDING}>
        <ActivitiesSection />
      </Section>

      <Section id={SECTION_IDS.works} bg="bg-ink" className={SECTION_PADDING}>
        <WorksSection />
      </Section>

      <Section id={SECTION_IDS.blog} className={SECTION_PADDING}>
        <BlogSection />
      </Section>

      <Section id={SECTION_IDS.access} className={SECTION_PADDING}>
        <AccessSection />
      </Section>

      <Footer />
    </div>
  );
}
