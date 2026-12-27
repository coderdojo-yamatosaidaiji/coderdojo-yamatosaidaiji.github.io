import { Link } from "wouter";
import { WORKS } from "@/constants/works";
import WorkCard from "@/components/WorkCard";
import WorksComingSoon from "@/components/WorksComingSoon";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { BUTTON_SECONDARY } from "@/lib/styles";

const PREVIEW_COUNT = 3;

export default function WorksSection() {
  return (
    <>
      <SectionHeading en="WORKS" ja="みんなの作品" dark />

      {WORKS.length === 0 ? (
        <WorksComingSoon onDark />
      ) : (
        <>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
            {WORKS.slice(0, PREVIEW_COUNT).map((work) => (
              <WorkCard key={work.id} work={work} onDark />
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <Link href="/works" className={`${BUTTON_SECONDARY} shadow-brand`}>
              すべて見る →
            </Link>
          </Reveal>
        </>
      )}
    </>
  );
}
