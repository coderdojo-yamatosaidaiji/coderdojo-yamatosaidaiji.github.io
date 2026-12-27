import DOMPurify from "isomorphic-dompurify";

// microCMSのリッチエディタは target="_blank" 付きリンクを出力しうるが、
// DOMPurifyはデフォルトでtarget属性を除去するため明示的に許可する。
const RICH_TEXT_CONFIG = {
  ADD_ATTR: ["target"],
};

/** microCMSなど外部CMSから受け取ったリッチテキストHTMLをサニタイズする */
export function sanitizeRichText(html: string): string {
  return DOMPurify.sanitize(html, RICH_TEXT_CONFIG);
}
