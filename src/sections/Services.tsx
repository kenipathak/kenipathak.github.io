import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { TechIcon } from "../components/TechIcon";
import { services } from "../data/services";
import { trackPointer } from "../lib/ui";

export function Services() {
  return (
    <Section
      id="services"
      title={
        <>
          How I Can <span className="grad">Help</span>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.08}>
            <article
              onMouseMove={trackPointer}
              className="card spot group h-full p-7 hover:-translate-y-2"
              style={{ "--glow": service.glow } as CSSProperties}
            >
              <span className="grid h-16 w-16 place-items-center rounded-2xl border border-line bg-ink transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
                <TechIcon tech={service.tech} size={32} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{service.text}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {service.list.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-cyan" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
