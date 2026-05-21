"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "bg-bg/85 backdrop-blur-md border-b border-fg/10"
            : "bg-transparent"
        }`}
      >
        <div className="container-edge flex h-16 items-center justify-between md:h-20">
          <a
            href="#top"
            className="font-serif text-xl tracking-tight text-fg transition-colors hover:text-accent md:text-2xl"
          >
            {SITE.name}
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-sm text-fg/70 transition-colors hover:text-fg"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              href="#contact"
              className="hidden rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent md:inline-block"
            >
              Get in touch
            </a>
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-fg/20 text-fg transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: barScale }}
          className="h-px origin-left bg-accent/70"
        />
      </header>

      <AnimatePresence>
        {open && <MobileMenu onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { cursorEnabled, toggleCursor } = useTheme();
  return (
    <motion.div
      key="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col bg-bg text-fg md:hidden"
    >
      <div className="container-edge flex h-16 items-center justify-between">
        <span className="font-serif text-xl text-fg">{SITE.name}</span>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-fg/20 text-fg hover:border-accent hover:text-accent"
        >
          <span className="relative block h-4 w-4">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <nav className="container-edge mt-10 flex flex-1 flex-col">
        <ul className="flex flex-col gap-1">
          {NAV.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 + i * 0.04, duration: 0.5 }}
            >
              <a
                href={item.href}
                onClick={onClose}
                className="block border-b border-fg/10 py-5 font-serif text-3xl tracking-tight text-fg transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-4 pb-10 pt-10">
          <a
            href={`mailto:${SITE.email}`}
            className="rounded-full bg-fg px-6 py-4 text-center text-sm font-medium text-bg hover:bg-accent"
          >
            Email Jackie
          </a>
          <button
            onClick={toggleCursor}
            className="rounded-full border border-fg/20 px-6 py-3 text-sm text-fg/80 hover:border-accent hover:text-accent"
          >
            Custom cursor · {cursorEnabled ? "On" : "Off"}
          </button>
          <div className="flex justify-center gap-5 text-sm text-fg/55">
            {SITE.socials.map((s) => (
              <a key={s.label} href={s.href} className="hover:text-accent">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </motion.div>
  );
}
