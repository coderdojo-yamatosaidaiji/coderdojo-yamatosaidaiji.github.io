
const PRESSABLE =
  "border-2 border-ink shadow-hard transition-[translate,box-shadow] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg";

const BUTTON_BASE = `${PRESSABLE} inline-flex items-center justify-center gap-2 px-6 py-3 font-bold no-underline`;

export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-brand text-white`;

export const BUTTON_SECONDARY = `${BUTTON_BASE} bg-white text-ink`;

export const CARD_LINK = `${PRESSABLE} block bg-white no-underline text-ink`;

export const CARD = "border-2 border-ink bg-white shadow-hard";

export const TAG =
  "inline-block border-2 border-ink bg-white px-2 text-xs font-bold leading-[1.8]";

export const BACK_LINK =
  "inline-flex items-center gap-2 text-sm font-bold text-ink-soft no-underline transition-colors duration-150 hover:text-ink";
