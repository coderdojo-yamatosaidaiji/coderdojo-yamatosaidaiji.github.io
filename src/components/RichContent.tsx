import { useMemo } from "react";
import parse from "html-react-parser";
import { sanitizeRichText } from "@/lib/sanitizeHtml";

interface RichContentProps {
  /** microCMSのリッチエディタから取得したHTML文字列 */
  html: string;
  className?: string;
}

/**
 * microCMSなどのリッチエディタブロックを安全にレンダリングする。
 * DOMPurifyでサニタイズしてからhtml-react-parserでReact要素に変換する。
 */
export function RichContent({ html, className }: RichContentProps) {
  const sanitized = useMemo(() => sanitizeRichText(html), [html]);

  if (!sanitized) return null;

  return <div className={className}>{parse(sanitized)}</div>;
}
