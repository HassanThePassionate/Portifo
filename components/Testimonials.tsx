"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";
import SectionLabel from "./SectionLabel";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative w-full bg-surface py-24 md:py-32">
      <div className="container-edge">
        <SectionLabel index="06" title="Praise" />
        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-12">
            <div className="relative min-h-[260px] md:min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={t.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="font-serif text-2xl leading-snug text-fg md:text-4xl">
                    <span className="text-accent">“</span>
                    {t.quote}
                    <span className="text-accent">”</span>
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center gap-4">
                    <div>
                      <div className="font-medium text-fg">{t.name}</div>
                      <div className="text-xs uppercase tracking-[0.18em] text-fg/55">
                        {t.role} · {t.org}
                      </div>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      {TESTIMONIALS.map((tt, idx) => (
                        <button
                          key={tt.id}
                          onClick={() => setI(idx)}
                          aria-label={`Show testimonial ${idx + 1}`}
                          className={`h-1 w-6 rounded-full transition-all duration-300 ${
                            idx === i ? "bg-fg" : "bg-fg/20 hover:bg-fg/40"
                          }`}
                        />
                      ))}
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
