"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import { SITE } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative w-full overflow-hidden bg-bg pt-28 md:pt-32"
    >
      <div className="container-edge grid grid-cols-1 items-center gap-12 pb-20 md:grid-cols-12 md:gap-10 md:pb-28 lg:gap-16">
        <motion.div style={{ opacity }} className="order-2 md:order-1 md:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 text-sm text-fg/55"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Currently writing in New York
          </motion.span>

          <h1 className="mt-6 font-serif text-display-lg leading-[0.95] text-fg">
            <TextReveal mode="word">Jackie</TextReveal>
            <br />
            <TextReveal mode="word" delay={0.15} className="italic text-fg/85">
              Longo.
            </TextReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-fg/70 md:text-xl"
          >
            {SITE.role}. {SITE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
            >
              See the work
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-3 rounded-full border border-fg/25 px-6 py-3.5 text-sm font-medium text-fg/80 transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yImg }}
          className="order-1 md:order-2 md:col-span-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2px] bg-surface"
          >
            <Image
              src={SITE.portrait}
              alt={`Portrait of ${SITE.name}`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 80vw"
              className="object-cover"
            />
            {/* subtle warm wash */}
            <div className="absolute inset-0 bg-gradient-to-tr from-fg/10 via-transparent to-transparent mix-blend-multiply" />

            {/* corner credit */}
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-[10px] uppercase tracking-[0.2em] text-bone">
              <span className="rounded-full bg-ink/40 px-3 py-1 backdrop-blur-sm">
                Portrait · 2026
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Press strip — calm, single line */}
      <div className="border-y border-fg/10">
        <div className="container-edge flex flex-wrap items-center gap-x-10 gap-y-3 py-6 text-xs uppercase tracking-[0.22em] text-fg/45">
          <span>Featured in</span>
          {[
            "The Sporting News",
            "The U.S. Sun",
            "Travel + Leisure",
            "Consumer Affairs",
            "Yahoo News",
            "Apple News",
            "MSN",
          ].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
