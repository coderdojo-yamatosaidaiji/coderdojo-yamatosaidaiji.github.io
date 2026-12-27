import { EXTERNAL_LINKS } from "@/constants/site";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { BUTTON_SECONDARY } from "@/lib/styles";

export default function AboutSection() {
  return (
    <>
      <SectionHeading en="ABOUT" ja="CoderDojoとは" />

      <Reveal
        as="p"
        className="mb-10 text-xl leading-[1.8] font-bold [word-break:auto-phrase] md:text-[28px]"
      >
        CoderDojoとは、プログラミングやweb製作、電子工作などを通じて、
        <span className="text-brand">
          子どもと大人が一緒に活動する非営利のコミュニティ
        </span>
        です。
      </Reveal>
      <Reveal as="p" className="mb-4 [word-break:auto-phrase]">
        2011年にアイルランドで始まり、世界では100の国と地域で1,900以上のDojoが開催されており、日本全国では200以上が開催されています。
      </Reveal>
      <Reveal as="p" className="mb-10 [word-break:auto-phrase]">
        このグループは、奈良県内の各地域で活動しているCoderDojoの開催案内と申し込みを受け付けるグループです。
      </Reveal>

      <div className="flex w-fit flex-col gap-4">
        <Reveal>
          <a
            href={EXTERNAL_LINKS.connpass}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON_SECONDARY} w-full`}
          >
            奈良県内のCoderDojo →
          </a>
        </Reveal>
        <Reveal>
          <a
            href={EXTERNAL_LINKS.coderDojoJapan}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON_SECONDARY} w-full`}
          >
            CoderDojo Japan公式サイト →
          </a>
        </Reveal>
      </div>
    </>
  );
}
