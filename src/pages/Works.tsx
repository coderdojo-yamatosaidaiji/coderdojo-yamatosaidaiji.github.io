import { useEffect } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { Section } from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import WorkCard from "@/components/WorkCard";
import WorksComingSoon from "@/components/WorksComingSoon";
import { WORKS } from "@/constants/works";
import { SECTION_IDS } from "@/constants/sectionIds";
import { BACK_LINK } from "@/lib/styles";

export default function Works() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <PageMeta
        title="みんなの作品"
        description="CoderDojo 大和西大寺に参加している子どもたちが作った作品の一覧です。"
        path="/works"
      />
      <Header />

      <Section className="py-16 md:py-24">
        <Link href={`/#${SECTION_IDS.works}`} className={`${BACK_LINK} mb-10`}>
          ← トップへ戻る
        </Link>

        <SectionHeading en="WORKS" ja="みんなの作品" as="h1" />

        {WORKS.length === 0 ? (
          <WorksComingSoon />
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
            {WORKS.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        )}
      </Section>

      <Footer />
    </div>
  );
}
