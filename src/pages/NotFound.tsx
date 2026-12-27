import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_INFO } from "@/constants/site";
import { BUTTON_PRIMARY } from "@/lib/styles";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <title>{`ページが見つかりませんでした | ${SITE_INFO.title}`}</title>
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p aria-hidden="true" className="dot-bold mb-6 text-[96px] leading-none tracking-[0.0625em] text-brand md:text-[128px]">
          404
        </p>
        <h1 className="mb-4 text-xl font-bold">ページが見つかりませんでした</h1>
        <p className="mb-10 text-ink-soft [word-break:auto-phrase]">
          お探しのページは、移動したか削除された可能性があります。
        </p>
        <Link href="/" className={BUTTON_PRIMARY}>
          トップページへ →
        </Link>
      </main>

      <Footer />
    </div>
  );
}
