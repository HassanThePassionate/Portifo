"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "./ThemeProvider";

type Variant = "default" | "link" | "view" | "drag";

export default function Cursor() {
  const { cursorEnabled } = useTheme();
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 360, damping: 30, mass: 0.4 });
  const y = useSpring(my, { stiffness: 360, damping: 30, mass: 0.4 });

  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>("default");
  const [label, setLabel] = useState<string>("");

  // Refs to avoid re-renders on every mouseover
  const lastVariant = useRef<Variant>("default");
  const lastLabel = useRef<string>("");
  const rafPending = useRef(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer || !cursorEnabled) {
      document.body.classList.remove("has-custom-cursor");
      return;
    }

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };

    const flush = () => {
      rafPending.current = false;
      setVariant(lastVariant.current);
      setLabel(lastLabel.current);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, [data-cursor]"
      );
      let nextV: Variant = "default";
      let nextL = "";
      if (interactive) {
        const v = interactive.dataset.cursor;
        nextL = interactive.dataset.cursorLabel ?? "";
        if (v === "drag") nextV = "drag";
        else if (v === "view") nextV = "view";
        else nextV = "link";
      }
      if (nextV === lastVariant.current && nextL === lastLabel.current) return;
      lastVariant.current = nextV;
      lastLabel.current = nextL;
      if (!rafPending.current) {
        rafPending.current = true;
        requestAnimationFrame(flush);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [mx, my, cursorEnabled]);

  if (!enabled || !cursorEnabled) return null;

  const size = variant === "default" ? 10 : variant === "link" ? 52 : 92;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
        style={{ x, y }}
      >
        <motion.div
          animate={{ width: size, height: size }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-bone/95 text-ink"
          style={{ width: size, height: size }}
        >
          {(variant === "view" || variant === "drag") && (
            <span className="flex h-full w-full items-center justify-center font-mono text-[10px] uppercase tracking-widest2">
              {label || (variant === "drag" ? "drag" : "view")}
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Outer halo — no spring for snappy outline */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99]"
        style={{ x: mx, y: my }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full border border-fg/20 mix-blend-difference" />
      </motion.div>
    </>
  );
}
