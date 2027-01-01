import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Soft glow behind the pointer, plus toast messages. */
export function Overlay() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const glowX = useSpring(x, { stiffness: 120, damping: 22 });
  const glowY = useSpring(y, { stiffness: 120, damping: 22 });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const showGlow = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX - 160);
      y.set(e.clientY - 160);
    };
    let timer = 0;
    const onToast = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 3500);
    };
    if (showGlow) addEventListener("pointermove", onMove, { passive: true });
    addEventListener("toast", onToast);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("toast", onToast);
      clearTimeout(timer);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 h-80 w-80 rounded-full mix-blend-multiply"
        style={{ x: glowX, y: glowY, background: "radial-gradient(closest-side, #2563eb12, transparent)" }}
      />
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
        <AnimatePresence>
          {message && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="rounded-xl border border-line bg-panel px-4 py-3 text-sm shadow-2xl"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
