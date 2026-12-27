import type { ReactNode } from "react";
import { ACCESS_INFO } from "@/constants/access";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { BUTTON_PRIMARY } from "@/lib/styles";

export default function AccessSection() {
  return (
    <>
      <SectionHeading en="ACCESS" ja="アクセス・開催情報" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
        <Reveal as="dl" className="divide-y divide-ink/20 border-y-2 border-ink">
          <InfoRow
            label="会場"
            details={ACCESS_INFO.venueDetail}
            note={
              <>
                {ACCESS_INFO.venueNotice}
                <span className="block text-brand">
                  {ACCESS_INFO.venueNoticeAction}
                </span>
              </>
            }
          >
            {ACCESS_INFO.venue}
          </InfoRow>
          <InfoRow label="開催日程" details={ACCESS_INFO.scheduleDetail}>
            {ACCESS_INFO.schedule}
          </InfoRow>
          <InfoRow label="申し込み" details={ACCESS_INFO.applicationDetail}>
            {ACCESS_INFO.application}
          </InfoRow>
          <InfoRow label="参加費">
            <span className="text-brand">{ACCESS_INFO.fee}</span>
          </InfoRow>
          <InfoRow label="対象年齢" details={ACCESS_INFO.targetAgeDetail}>
            {ACCESS_INFO.targetAge}
          </InfoRow>
        </Reveal>

        <Reveal>
          <iframe
            title="会場の地図"
            src={ACCESS_INFO.mapUrl}
            className="block h-80 w-full border-2 border-ink md:h-120"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          <a
            href={ACCESS_INFO.connpassUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON_PRIMARY} mt-8 w-full py-4`}
          >
            connpassで確認・申し込む →
          </a>
        </Reveal>
      </div>
    </>
  );
}

function InfoRow({
  label,
  details = [],
  note,
  children,
}: {
  label: string;
  details?: string[];
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-x-4 gap-y-1 py-6 lg:grid-cols-[6em_1fr]">
      <dt className="text-sm leading-[1.8] font-bold text-ink-soft">{label}</dt>
      <dd className="text-lg leading-[1.6] font-bold [word-break:auto-phrase]">
        {children}
        {details.map((detail) => (
          <p
            key={detail}
            className="mt-2 text-sm leading-[1.8] font-medium text-ink-soft"
          >
            {detail}
          </p>
        ))}
        {note && <p className="mt-4 text-sm leading-[1.8]">{note}</p>}
      </dd>
    </div>
  );
}
