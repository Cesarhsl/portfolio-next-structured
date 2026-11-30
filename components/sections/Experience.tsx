"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experiences } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experiencia" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Experiência"
          title={
            <>
              Trajetória <span className="serif-accent text-primary">liderando</span> dados, sistemas e IA.
            </>
          }
          description="Mais de 4 anos conectando tecnologia à operação — de pipelines e BI a agentes de IA em produção."
        />

        <ol ref={listRef} className="relative">
          <div aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(16rem+7px)]" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-primary to-accent md:left-[calc(16rem+7px)]"
          />

          {experiences.map((exp, i) => (
            <li key={exp.role} className="relative grid gap-4 pb-14 pl-10 last:pb-0 md:grid-cols-[16rem_1fr] md:gap-0 md:pl-0">
              <Reveal className="md:pr-10 md:text-right" delay={0.05}>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-fg-subtle">{exp.period}</p>
                <p className="mt-2 font-medium text-fg">{exp.company}</p>
                <p className="text-sm text-fg-subtle">{exp.location}</p>
              </Reveal>

              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-1 size-[15px] rounded-full border-2 border-bg md:left-[16rem]",
                  exp.current ? "bg-primary shadow-[0_0_0_4px_var(--primary-soft)]" : "bg-line-strong",
                )}
              />

              <Reveal className="md:pl-12" delay={0.1 + i * 0.02}>
                <h3 className="flex flex-wrap items-center gap-3 text-xl font-semibold tracking-tight md:text-2xl">
                  {exp.role}
                  {exp.current && (
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
                      Atual
                    </span>
                  )}
                </h3>
                <ul className="mt-5 space-y-3">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-fg-muted">
                      <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-fg-subtle" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
