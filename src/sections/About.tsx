import { Download } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { TechIcon } from "../components/TechIcon";
import { Terminal } from "../components/Terminal";
import { profile } from "../data/profile";
import { tech } from "../data/tech";
import { downloadResume } from "../lib/resume";
import { trackPointer } from "../lib/ui";

const facts = [
  ["Location", profile.location],
  ["Role", profile.title],
  ["Focus", "E-commerce, backends, automation"],
];

const coreTech = [tech.shopify, tech.laravel, tech.php, tech.react, tech.wp, tech.mysql, tech.cloudflare];

const photoFrame = "h-36 w-28 shrink-0 overflow-hidden rounded-2xl border border-line sm:h-44 sm:w-36";

function Photo() {
  if (profile.photo) return <img src={profile.photo} alt={profile.name} className={`${photoFrame} object-cover`} />;
  return (
    <svg
      viewBox="0 0 120 150"
      role="img"
      aria-label="Photo placeholder"
      className={`${photoFrame} bg-gradient-to-b from-blue/10 to-violet/20`}
      preserveAspectRatio="xMidYMax slice"
    >
      <g className="fill-violet/35">
        <circle cx="60" cy="58" r="27" />
        <path d="M8 150c0-34 23-54 52-54s52 20 52 54z" />
      </g>
    </svg>
  );
}

export function About() {
  return (
    <Section
      id="about"
      title={
        <>
          More Than Just <span className="grad">Writing Code.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed">
            I am a web developer who enjoys solving real-world problems through technology. From developing backend systems to
            customizing e-commerce platforms and integrating third-party APIs, I focus on creating solutions that are reliable,
            maintainable, and user-friendly.
          </p>
          <p className="mt-5 leading-relaxed text-mute">{profile.summary}</p>
          <p className="mt-5 leading-relaxed text-mute">{profile.experienceSummary}</p>
          <button className="btn-primary mt-8" onClick={downloadResume}>
            <Download size={17} aria-hidden />
            Download CV
          </button>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card spot overflow-hidden" onMouseMove={trackPointer}>
            <div className="flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-xs text-mute">
              <TechIcon tech={tech.php} size={18} />
              <span>developer.profile</span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-5">
                <Photo />
                <div>
                  <h3 className="font-display text-xl font-semibold">{profile.name}</h3>
                  <p className="text-sm text-mute">{profile.title}</p>
                </div>
              </div>
              <dl className="mt-5 divide-y divide-line text-sm">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-mute">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Core technologies">
                {coreTech.map((item) => (
                  <li
                    key={item.name}
                    title={item.name}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-ink transition hover:-translate-y-1"
                  >
                    <TechIcon tech={item} size={19} />
                    <span className="sr-only">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Terminal />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
