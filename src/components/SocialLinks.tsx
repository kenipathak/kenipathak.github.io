import { Mail } from "lucide-react";
import { logos } from "../data/logos";
import { profile } from "../data/profile";
import { toast } from "../lib/ui";
import { TechIcon } from "./TechIcon";

const logo = (path: string) => <TechIcon size={18} tech={{ name: "", color: "currentColor", path }} />;

const links = [
  { name: "LinkedIn", href: profile.linkedin, icon: logo(logos.linkedin) },
  { name: "GitHub", href: profile.github, icon: logo(logos.github) },
  { name: "Email", href: profile.email && `mailto:${profile.email}`, icon: <Mail size={18} aria-hidden /> },
];

export function SocialLinks() {
  const style = "btn-ghost !px-0 w-11";
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ name, href, icon }) => (
        <li key={name}>
          {href ? (
            <a className={style} href={href} target="_blank" rel="noreferrer" aria-label={name}>
              {icon}
            </a>
          ) : (
            <button
              type="button"
              className={`${style} text-mute`}
              aria-label={`${name} (not added yet)`}
              title={`${name} not added yet`}
              onClick={() => toast(`The ${name} ${name === "Email" ? "address" : "link"} hasn’t been added yet.`)}
            >
              {icon}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
