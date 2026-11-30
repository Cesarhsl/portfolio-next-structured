import { GraduationCap, Languages, BookOpen } from "lucide-react";
import { courses, education, languages } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="formacao" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="Formação"
          title={
            <>
              Aprendizado <span className="serif-accent text-primary">contínuo</span>.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <SpotlightCard className="h-full p-6 md:p-8">
              <div className="mb-8 flex items-center gap-3">
                <GraduationCap className="size-5 text-primary" />
                <h3 className="font-semibold">Acadêmica</h3>
              </div>
              <ol className="divide-y divide-line">
                {education.map((e) => (
                  <li key={e.title} className="grid gap-1 py-5 first:pt-0 last:pb-0 md:grid-cols-[1fr_auto] md:gap-6">
                    <div>
                      <p className="text-lg font-medium tracking-tight">{e.title}</p>
                      <p className="text-fg-muted">{e.org}</p>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-subtle md:pt-1.5">{e.period}</p>
                  </li>
                ))}
              </ol>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard className="h-full p-6 md:p-8">
              <div className="mb-8 flex items-center gap-3">
                <Languages className="size-5 text-primary" />
                <h3 className="font-semibold">Idiomas</h3>
              </div>
              <ul className="space-y-4">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-sm text-fg-subtle">{l.level}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.05}>
            <SpotlightCard className="p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <BookOpen className="size-5 text-primary" />
                <h3 className="font-semibold">Formação complementar</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {courses.map((c) => (
                  <li key={c} className="chip">
                    {c}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
