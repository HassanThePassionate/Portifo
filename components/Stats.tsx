"use client";

import { useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/data";

export default function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section ref={ref} className="relative w-full bg-bg py-20 md:py-24">
      <div className="container-edge">
        <ul className="grid grid-cols-2 gap-y-12 border-y border-fg/10 py-12 md:grid-cols-4 md:gap-y-0 md:py-16">
          {STATS.map((s, i) => (
            <li
              key={s.label}
              className={`flex flex-col gap-2 px-2 text-fg md:px-6 ${
                i !== 0 ? "md:border-l md:border-fg/10" : ""
              }`}
            >
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-5xl leading-none text-fg md:text-6xl">
                  <Counter raw={s.value} inView={inView} />
                </span>
                {s.suffix && (
                  <span className="font-serif text-2xl text-accent md:text-3xl">
                    {s.suffix}
                  </span>
                )}
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-fg/55">
                {s.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Counter({ raw, inView }: { raw: string; inView: boolean }) {
  const match = raw.match(/^([0-9.]+)(.*)$/);
  const isNumeric = match !== null;
  const target = match ? parseFloat(match[1]) : 0;
  const unit = match ? match[2] ?? "" : "";

  const mv = useMotionValue(0);
  const [val, setVal] = useState("0");

  useEffect(() => {
    if (!inView || !isNumeric) return;
    const controls = animate(mv, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
    });
    const unsub = mv.on("change", (v) => {
      const fmt = target >= 100 ? Math.round(v) : v.toFixed(1);
      setVal(String(fmt));
    });
    return () => {
      controls.stop();
      unsub();
    };
  }, [inView, mv, target, isNumeric]);

  if (!isNumeric) return <>{raw}</>;
  return (
    <>
      {val}
      {unit}
    </>
  );
}
