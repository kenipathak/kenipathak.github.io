import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { prefersReducedMotion } from "../lib/ui";

const commands = [
  {
    cmd: "whoami",
    out: `${profile.name.toLowerCase().replace(/\s+/g, "-")}, ${profile.title.toLowerCase()}`,
  },
  { cmd: "ls ./work", out: "shopify  laravel  integrations  automation" },
  { cmd: "cat focus.txt", out: "reliable, maintainable, user-friendly" },
];

/** Types each command in turn, then starts over. */
export function Terminal() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLine(commands.length);
      return;
    }
    const finished = line >= commands.length;
    const typed = !finished && chars >= commands[line].cmd.length;
    const timer = setTimeout(
      () => {
        if (finished) {
          setLine(0);
          setChars(0);
        } else if (typed) {
          setLine(line + 1);
          setChars(0);
        } else setChars(chars + 1);
      },
      finished ? 5000 : typed ? 600 : 75,
    );
    return () => clearTimeout(timer);
  }, [line, chars]);

  return (
    <div className="min-h-[10.5rem] border-t border-line bg-ink p-5 font-mono text-xs leading-6" aria-label="Terminal summary">
      {commands.slice(0, line).map(({ cmd, out }) => (
        <div key={cmd}>
          <p>
            <span className="text-cyan">$</span> {cmd}
          </p>
          <p className="text-mute">{out}</p>
        </div>
      ))}
      {line < commands.length && (
        <p>
          <span className="text-cyan">$</span> {commands[line].cmd.slice(0, chars)}
          <span className="caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-cyan" />
        </p>
      )}
    </div>
  );
}
