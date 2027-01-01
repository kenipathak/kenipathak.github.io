import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { downloadResume } from "../lib/resume";
import { navItems, sectionLink } from "../lib/ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((item) => {
      const section = document.getElementById(item.toLowerCase());
      if (section) observer.observe(section);
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => setOpen(false);
  const items = (className: string) =>
    navItems.map((item) => {
      const id = item.toLowerCase();
      const current = active === id;
      return (
        <li key={item}>
          <a
            {...sectionLink(id, close)}
            aria-current={current ? "true" : undefined}
            className={`${className} transition hover:text-text ${current ? "text-text" : "text-mute"}`}
          >
            {item}
          </a>
        </li>
      );
    });

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a {...sectionLink("home", close)} className="font-display text-xl font-bold tracking-tight">
          {profile.name.split(" ")[0].toUpperCase()}
          <span className="grad">.</span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">{items("text-sm font-medium")}</ul>
        <div className="flex gap-2">
          <button className="btn-ghost !min-h-10" onClick={downloadResume}>
            <Download size={16} aria-hidden />
            Resume
          </button>
          <button
            className="btn-ghost !min-h-10 !px-3 lg:!hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu"
            className="wrap overflow-hidden lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {items("block border-t border-line py-3.5 font-display text-lg")}
          </motion.ul>
        )}
      </AnimatePresence>
      <motion.div
        aria-hidden
        className="h-px origin-left bg-gradient-to-r from-blue via-violet to-cyan"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
