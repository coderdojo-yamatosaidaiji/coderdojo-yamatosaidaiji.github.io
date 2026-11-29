import { ACTIVITY_FEATURES } from "@/constants/activities";

export default function ActivitiesSection() {
  return (
    <>
      {/* Section Header */}
      <div className="mb-16">
        <div className="text-xs font-bold tracking-[0.15em] uppercase text-[#0097FF] mb-3 font-['Space_Grotesk',sans-serif]">
          Activities
        </div>
        <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.2] font-['Space_Grotesk',sans-serif] mb-4">
          活動内容について
        </h2>
        <div className="w-16 h-0.75 bg-[#FFE135] border border-[#1A1A1A]" />
      </div>

      {/* Intro Text */}
      <div className="max-w-200 mb-12 text-lg leading-[1.8] font-['Noto_Sans_JP',sans-serif]">
        <p className="mb-4">
          CoderDojoは、プログラミングなどに関心のある子供たちをサポートする活動です。
          <strong className="text-[#0097FF]">
            「プログラミングを教える場」ではありませんので、「教科書」や「カリキュラム」はありません。
          </strong>
        </p>
        <p>
          子どもたちがやりたいことをやるクラブ活動であり、メンターの方々がそれをサポートしています。
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-8 mb-16">
        {ACTIVITY_FEATURES.map((feature) => (
          <div
            key={feature.id}
            className="border-[3px] border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] p-8 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#1A1A1A]"
          >
            <h3 className="text-xl font-bold mb-4 font-['Space_Grotesk',sans-serif] text-[#0097FF]">
              {feature.title}
            </h3>
            <p className="text-[0.95rem] leading-[1.7] text-[#6B7280] font-['Noto_Sans_JP',sans-serif]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Requirements Section */}
      <div className="bg-[#FAF7F2] border-[3px] border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] p-8">
        <h3 className="text-2xl font-bold mb-6 font-['Space_Grotesk',sans-serif]">
          持ち物（必須）
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-bold mb-3 font-['Noto_Sans_JP',sans-serif] text-[#0097FF]">
              ノートパソコン (Mac/Windowsどちらでも可)
            </h4>
            <p className="text-[0.95rem] leading-[1.7] text-[#6B7280] font-['Noto_Sans_JP',sans-serif]">
              実際にパソコンを使った作業を行います。ノートパソコンは必ず持参をお願いします。
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-3 font-['Noto_Sans_JP',sans-serif] text-[#0097FF]">
              インターネット接続
            </h4>
            <p className="text-[0.95rem] leading-[1.7] text-[#6B7280] font-['Noto_Sans_JP',sans-serif]">
              会場ではWi-Fiによるインターネット接続が利用可能です。セキュリティの関係上、Windows
              XPなどサポートが終了しているOS搭載のパソコン持ち込みはご遠慮ください。
            </p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-[#10B98120] border-2 border-[#10B981] rounded">
          <p className="text-sm leading-[1.7] text-[#1A1A1A] font-['Noto_Sans_JP',sans-serif]">
            💡 <strong>ヒント:</strong>{" "}
            多くの場合、古いOSのパソコンは動作も遅くDojoでの利用に耐えないことがほとんどです。
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-6 font-['Space_Grotesk',sans-serif]">
          よくある質問
        </h3>

        <div className="flex flex-col gap-4">
          {[
            {
              q: "まったくやったことが無い子供たちは参加できますか？",
              a: "もちろんです！まったく初めての子供たちには、初回にツールの使い方などのレクチャーをしていますので、まったく初めてでも大丈夫です。",
            },
            {
              q: "参加費はかかりますか？",
              a: "いいえ、完全無料です。CoderDojoは非営利のコミュニティです。",
            },
            {
              q: "保護者の同伴は必要ですか？",
              a: "参加者が小学校低学年の場合は、保護者の同伴をお願いしています。詳しくはconnpassの各イベントページをご確認ください。",
            },
          ].map((faq, i) => (
            <div
              key={i}
              className={`border-2 border-[#1A1A1A] p-6 ${i % 2 === 0 ? "bg-white" : "bg-[#FAF7F2]"}`}
            >
              <h4 className="text-base font-bold mb-3 font-['Noto_Sans_JP',sans-serif] text-[#0097FF]">
                Q. {faq.q}
              </h4>
              <p className="text-[0.95rem] leading-[1.7] text-[#6B7280] font-['Noto_Sans_JP',sans-serif]">
                A. {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
