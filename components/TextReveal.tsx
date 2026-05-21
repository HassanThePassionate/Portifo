"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  /** Split mode: 'word' (default) or 'char' */
  mode?: "word" | "char";
};

export default function TextReveal({
  children,
  as: Tag = "span",
  className = "",
  stagger = 0.06,
  delay = 0,
  once = true,
  mode = "word",
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once, amount: 0.4, margin: "0px 0px -10% 0px" });

  const tokens =
    mode === "char"
      ? Array.from(children)
      : children.split(/(\s+)/g); // keep whitespace

  return (
    <Tag className={className}>
      <span ref={ref} className="inline-block">
        {tokens.map((token, i) => {
          if (/^\s+$/.test(token)) {
            return <span key={i}>{token}</span>;
          }
          return (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom leading-[1.05]"
            >
              <motion.span
                className="inline-block will-change-transform"
                initial={{ y: "110%" }}
                animate={inView ? { y: "0%" } : { y: "110%" }}
                transition={{
                  duration: 0.85,
                  delay: delay + i * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {token}
              </motion.span>
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

export function FadeIn({
  children,
  delay = 0,
  y = 24,
  className = "",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once, amount: 0.35 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
