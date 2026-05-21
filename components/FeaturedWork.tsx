"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import TextReveal, { FadeIn } from "./TextReveal";

export default function FeaturedWork() {
  return (
    <section id="work" className="relative w-full bg-surface py-24 md:py-32">
      <div className="container-edge">
        <SectionLabel index="02" title="Selected work" />
        <div className="mt-10 grid grid-cols-1 items-end gap-8 md:mt-14 md:grid-cols-12">
          <h2 className="md:col-span-8 font-serif text-display-md leading-[1.05] text-fg">
            <TextReveal mode="word">
              {"Four pieces, four reasons to still trust the form."}
            </TextReveal>
          </h2>
          <FadeIn delay={0.15} className="md:col-span-4">
            <p className="text-pretty text-base leading-relaxed text-fg/65">
              A small edit of long-form features, profiles, and serial columns from the past
              three years.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <FadeIn>
      <article
        className={`grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12 ${
          reversed ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <a
          href={project.href}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-bg md:col-span-7"
        >
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </a>

        <div className="md:col-span-5">
          <div className="flex items-baseline gap-4 text-xs uppercase tracking-[0.2em] text-fg/55">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span>{project.category}</span>
            <span className="text-fg/35">·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-5 font-serif text-3xl leading-[1.1] text-fg md:text-[2.6rem]">
            <a
              href={project.href}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </a>
          </h3>

          <p className="mt-5 max-w-md text-base leading-relaxed text-fg/65">
            {project.description}
          </p>

          <div className="mt-7 flex items-center gap-5 text-sm text-fg/55">
            <span>{project.outlet}</span>
            <span className="h-px w-6 bg-fg/25" />
            <a
              href={project.href}
              className="group inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-accent"
            >
              Read piece
              <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
            </a>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}
