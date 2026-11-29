import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  bg?: string;
  className?: string;
  children: ReactNode;
}

export const Section = ({ id, bg, className, children }: SectionProps) => {
  return (
    <section id={id} className={cn("w-full", bg, className)}>
      <div className="max-w-300 mx-auto px-[clamp(1rem,4vw,2rem)]">
        {children}
      </div>
    </section>
  );
};
