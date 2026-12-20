import type { ComponentPropsWithoutRef, ElementType } from "react";
import { clsx } from "clsx";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type RevealProps<T extends ElementType> = {
  as?: T;
  move?: boolean;
} & ComponentPropsWithoutRef<T>;

// cn（tailwind-merge）を通すと shadow-hard と shadow-brand の片方が消えるので clsx で連結
export default function Reveal<T extends ElementType = "div">({
  as,
  move = true,
  className,
  ...props
}: RevealProps<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useScrollAnimation();

  return (
    <Tag
      ref={ref}
      className={clsx("reveal", move && "reveal-up", className)}
      {...props}
    />
  );
}
