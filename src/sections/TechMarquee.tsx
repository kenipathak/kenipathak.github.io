import { TechIcon } from "../components/TechIcon";
import { marqueeTech, type Tech } from "../data/tech";

/** One half of the loop. The list repeats so it stays wider than the screen; repeats are hidden from screen readers. */
function Half({ items, copy }: { items: Tech[]; copy?: boolean }) {
  return (
    <ul className={`marquee-half flex gap-3 pr-3 ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
      {[...items, ...items].map((item, i) => {
        const repeat = i >= items.length;
        return (
          <li
            key={i}
            aria-hidden={repeat || undefined}
            className={`flex items-center gap-3 rounded-xl border border-line bg-panel px-5 py-3 ${repeat ? "motion-reduce:hidden" : ""}`}
          >
            <TechIcon tech={item} size={22} />
            <span className="whitespace-nowrap text-sm font-semibold">{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Row({ items, reverse }: { items: Tech[]; reverse?: boolean }) {
  return (
    <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
      <Half items={items} />
      <Half items={items} copy />
    </div>
  );
}

export function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="border-y border-line py-8">
      <div className="marquee flex flex-col gap-3 overflow-hidden">
        <Row items={marqueeTech} />
        <Row items={[...marqueeTech.slice(6), ...marqueeTech.slice(0, 6)]} reverse />
      </div>
    </section>
  );
}
