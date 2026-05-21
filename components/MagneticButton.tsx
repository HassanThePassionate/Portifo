"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a";
  href?: string;
} & ComponentPropsWithoutRef<"button">;

export default function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  as = "button",
  href,
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    mx.set(relX * strength);
    my.set(relY * strength);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const inner = (
    <motion.span
      style={{ x, y }}
      className="inline-flex items-center justify-center gap-3"
    >
      {children}
    </motion.span>
  );

  if (as === "a") {
    return (
      <a
        ref={ref as React.MutableRefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.MutableRefObject<HTMLButtonElement>}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      {...rest}
    >
      {inner}
    </button>
  );
}
