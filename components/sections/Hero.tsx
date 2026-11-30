"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { hero, site } from "@/lib/content";
import { EASE_FLUID } from "@/lib/utils";
import { useIntro } from "@/components/providers";
import { AgentDemo } from "./AgentDemo";

const container: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(10px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: EASE_FLUID } },
};

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % hero.rotating.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-grid align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={hero.rotating[i]}
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: EASE_FLUID }}
          className="serif-accent whitespace-nowrap text-primary"
        >
          {hero.rotating[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const { ready } = useIntro();

  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-x-clip pb-16 pt-32 md:pt-36">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />

      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        <motion.div className="min-w-0" variants={container} initial="hidden" animate={ready ? "shown" : "hidden"}>
          <motion.p variants={item} className="eyebrow mb-8 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 normal-case tracking-normal text-fg-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              AI Engineer
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              {site.location}
            </span>
          </motion.p>

          <motion.h1 variants={item} className="text-display">
            César Lima
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-[clamp(1.375rem,1rem+1.6vw,2.25rem)] font-medium leading-tight tracking-tight text-fg-muted"
          >
            Construo <RotatingWord />
            <br />
            que resolvem problemas reais.
          </motion.p>

          <motion.p variants={item} className="mt-8 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
            {hero.summary}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <a href="#projetos" className="btn btn-primary group">
              Ver projetos
              <ArrowDownRight className="size-4 transition-transform duration-500 group-hover:rotate-[-45deg]" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group">
              LinkedIn
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
            {hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight md:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-fg-subtle md:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE_FLUID }}
        >
          <AgentDemo start={ready} />
        </motion.div>
      </div>
    </section>
  );
}
