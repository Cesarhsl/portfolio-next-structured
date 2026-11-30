"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import { projects, site, type Project } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useIntro } from "@/components/providers";
import { cn, EASE_FLUID } from "@/lib/utils";

/** Resultados publicados no README do GraphRAG Lab (recall de trechos, 30 perguntas de teste). */
const RECALL = [
  { label: "Vetorial", value: 0.778 },
  { label: "Híbrida (vetor + grafo)", value: 0.765 },
  { label: "Só grafo", value: 0.272 },
];

function RecallChart() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const { ready } = useIntro();
  const show = inView && ready;

  return (
    <div ref={ref} className="rounded-2xl border border-line bg-surface/50 p-5">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">Recall de trechos · teste</p>
      <div className="space-y-3.5">
        {RECALL.map((r, i) => (
          <div key={r.label}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="text-fg-muted">{r.label}</span>
              <span className="font-mono tabular-nums">{r.value.toFixed(3).replace(".", ",")}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <motion.div
                className={cn("h-full rounded-full", i === 0 ? "bg-primary" : i === 1 ? "bg-primary/60" : "bg-accent")}
                initial={{ width: 0 }}
                animate={show ? { width: `${r.value * 100}%` } : undefined}
                transition={{ duration: 1.4, delay: 0.2 + i * 0.12, ease: EASE_FLUID }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectLinks({ links }: { links?: Project["links"] }) {
  if (!links?.length) return null;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-fg"
        >
          <Github className="size-4 text-fg-subtle" />
          <span className="link-underline">{l.label}</span>
          <ArrowUpRight className="size-3.5 text-fg-subtle transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </a>
      ))}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="chip !px-2.5 !py-1 !text-xs">
          {t}
        </span>
      ))}
    </div>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projetos" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Projetos"
          title={
            <>
              Trabalho <span className="serif-accent text-primary">selecionado</span>.
            </>
          }
          description="Uma mistura de pesquisa aberta, produtos internos e projetos pessoais — com resultados medidos quando há como medir."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <SpotlightCard className="flex h-full flex-col gap-8 p-6 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow">{featured.kind}</span>
                <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                  Destaque
                </span>
              </div>

              <div>
                <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">{featured.title}</h3>
                <p className="mt-5 max-w-2xl leading-relaxed text-fg-muted md:text-lg">{featured.description}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-[1fr_1.1fr]">
                <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
                  {featured.highlights?.map((h) => (
                    <div key={h.label} className="rounded-2xl border border-line p-4">
                      <dd className="text-lg font-semibold tracking-tight sm:text-xl md:text-2xl">{h.value}</dd>
                      <dt className="mt-1 text-xs text-fg-subtle">{h.label}</dt>
                    </div>
                  ))}
                </dl>
                <RecallChart />
              </div>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-6">
                <Tags tags={featured.tags} />
                <ProjectLinks links={featured.links} />
              </div>
            </SpotlightCard>
          </Reveal>

          {rest.map((p, i) => (
            <Reveal key={p.title} delay={0.06 * (i % 3)}>
              <SpotlightCard className="flex h-full flex-col gap-5 p-6 md:p-7">
                <span className="eyebrow">{p.kind}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{p.description}</p>
                </div>
                <div className="mt-auto space-y-5">
                  <Tags tags={p.tags} />
                  <ProjectLinks links={p.links} />
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group">
            <Github className="size-4" />
            Mais no GitHub
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
