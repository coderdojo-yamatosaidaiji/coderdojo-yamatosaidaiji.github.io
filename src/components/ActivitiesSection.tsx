import { ACTIVITY_FEATURES } from "@/constants/activities";
import { FAQ_ITEMS } from "@/constants/faq";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { CARD } from "@/lib/styles";

const FAQ_ROW = "grid grid-cols-[1em_1fr] gap-x-3";

export default function ActivitiesSection() {
  return (
    <>
      <SectionHeading en="ACTIVITIES" ja="活動内容" />

      <Reveal className="mb-12 [word-break:auto-phrase]">
        <p className="mb-4">
          CoderDojoは、プログラミングなどに関心のある子供たちをサポートする活動です。
          <strong className="font-bold text-brand">
            「プログラミングを教える場」ではありませんので、「教科書」や「カリキュラム」はありません。
          </strong>
        </p>
        <p>
          子どもたちがやりたいことをやるクラブ活動であり、メンターの方々がそれをサポートしています。
        </p>
      </Reveal>

      <ul className="mb-24 grid grid-cols-1 gap-6 md:grid-cols-2">
        {ACTIVITY_FEATURES.map((feature, index) => (
          <Reveal as="li" key={feature.id} className={`${CARD} p-6`}>
            <h3 className="mb-3 flex items-center gap-4 text-lg font-bold">
              <span
                aria-hidden="true"
                className="dot-bold text-[32px] leading-none text-brand"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {feature.title}
            </h3>
            <p className="text-sm leading-[1.8] text-ink-soft [word-break:auto-phrase]">
              {feature.description}
            </p>
          </Reveal>
        ))}
      </ul>

      <Reveal as="h3" className="mb-6 flex items-center gap-3">
        <span aria-hidden="true" className="dot-bold text-[32px] leading-none">
          FAQ
        </span>
        <span className="text-base font-bold">よくある質問</span>
      </Reveal>

      <dl className="flex flex-col gap-4">
        {FAQ_ITEMS.map((faq) => (
          <Reveal key={faq.q} className={`${CARD} p-5 md:p-6`}>
            <dt className={`${FAQ_ROW} mb-2 font-bold`}>
              <span aria-hidden="true" className="dot-bold text-brand">
                Q
              </span>
              <span>{faq.q}</span>
            </dt>
            <dd className={`${FAQ_ROW} text-[0.95rem] leading-[1.8] text-ink-soft`}>
              <span aria-hidden="true" className="dot-bold">
                A
              </span>
              <span className="[word-break:auto-phrase]">{faq.a}</span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </>
  );
}
