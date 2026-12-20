import { useEffect, useRef } from "react";

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 5;

let observer: IntersectionObserver | undefined;

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries, io) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const el = target as HTMLElement;
        const steps = Math.min(order++, MAX_STAGGER_STEPS);
        el.style.setProperty("--reveal-delay", `${steps * STAGGER_MS}ms`);
        el.dataset.revealed = "";
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  return observer;
}

export function useScrollAnimation<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return ref;
}
