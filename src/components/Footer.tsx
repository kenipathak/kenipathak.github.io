import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";
import { navItems, sectionLink } from "../lib/ui";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-mute">{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex max-w-md flex-wrap gap-x-5 gap-y-2 text-sm text-mute">
            {navItems.map((item) => (
              <li key={item}>
                <a className="inline-block py-1 hover:text-text" {...sectionLink(item.toLowerCase())}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-mute">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a {...sectionLink("home")} className="btn-ghost group">
          <ArrowUp size={16} className="transition group-hover:-translate-y-1" aria-hidden />
          Back to top
        </a>
      </div>
    </footer>
  );
}
