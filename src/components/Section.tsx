import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = { id: string; title: ReactNode; intro?: string; children: ReactNode };

export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-16 py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="mb-12 max-w-2xl">
          <h2 id={`${id}-h`} className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.75rem]">
            {title}
          </h2>
          {intro && <p className="mt-4 leading-relaxed text-mute">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
