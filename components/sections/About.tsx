import { BrainCircuit, Code2, Database, Users } from "lucide-react";
import { about } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [BrainCircuit, Code2, Database, Users];

export function About() {
  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="Sobre"
          title={
            <>
              Da análise de dados à <span className="serif-accent text-primary">engenharia de IA</span>.
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="space-y-6">
            <Reveal>
              <p className="text-xl font-medium leading-snug tracking-tight md:text-2xl">{about.lead}</p>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p className="leading-relaxed text-fg-muted md:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {about.pillars.map((pillar, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={pillar.title} delay={0.07 * i}>
                  <SpotlightCard className="h-full p-6">
                    <span className="mb-6 grid size-10 place-items-center rounded-xl bg-primary-soft text-primary md:mb-10">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mb-2 text-lg font-semibold">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-fg-muted">{pillar.text}</p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
