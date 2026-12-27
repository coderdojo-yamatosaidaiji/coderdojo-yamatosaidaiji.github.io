import Reveal from "@/components/Reveal";
import { CARD } from "@/lib/styles";

export default function WorksComingSoon({ onDark = false }: { onDark?: boolean }) {
  return (
    <Reveal
      className={`${CARD} px-6 py-16 text-center ${onDark ? "shadow-brand" : ""}`}
    >
      <p className="mb-3 text-xl font-bold">準備中</p>
      <p className="text-sm text-ink-soft [word-break:auto-phrase]">
        子どもたちの作品を、ここで紹介する予定です。
      </p>
    </Reveal>
  );
}
