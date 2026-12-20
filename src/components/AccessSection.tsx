import type { ReactNode } from "react";
import { ACCESS_INFO } from "@/constants/access";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { BUTTON_PRIMARY, CARD } from "@/lib/styles";

export default function AccessSection() {
  return (
    <>
      <SectionHeading en="ACCESS" ja="アクセス・開催情報" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <Reveal>
          <dl className={`${CARD} divide-y-2 divide-ink`}>
            <InfoRow label="会場">{ACCESS_INFO.venue}</InfoRow>
            <InfoRow label="開催日程">
              {ACCESS_INFO.schedule}
              <p className="mt-1 text-sm leading-[1.8] font-medium text-ink-soft [word-break:auto-phrase]">
                {ACCESS_INFO.scheduleDetail}
              </p>
            </InfoRow>
            <InfoRow label="参加費">
              <span className="text-brand">{ACCESS_INFO.fee}</span>
            </InfoRow>
            <InfoRow label="対象年齢">{ACCESS_INFO.targetAge}</InfoRow>
          </dl>

          <a
            href={ACCESS_INFO.connpassUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON_PRIMARY} mt-8 w-full py-4`}
          >
            connpassで申し込む →
          </a>
        </Reveal>

        <Reveal className={`${CARD} min-h-80 overflow-hidden`}>
          <iframe
            title="会場周辺の地図"
            src={ACCESS_INFO.mapUrl}
            width="100%"
            height="100%"
            className="block h-full min-h-80 border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Reveal>
      </div>
    </>
  );
}

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[5.5em_1fr] gap-4 p-5">
      <dt className="text-sm leading-[1.8] font-bold text-ink-soft">{label}</dt>
      <dd className="font-bold">{children}</dd>
    </div>
  );
}
