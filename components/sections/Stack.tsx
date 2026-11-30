import { stack } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const marquee = stack.flatMap((g) => g.items);

export function Stack() {
  return (
    <section id="stack" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="Stack"
          title={
            <>
              Ferramentas do <span className="serif-accent text-primary">dia a dia</span>.
            </>
          }
          description="Escolho a ferramenta pelo problema — mas estas são as que uso com mais frequência para levar IA, dados e software para produção."
        />
      </div>

      <div className="mask-fade-x mb-14 overflow-hidden border-y border-line py-6" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-2xl font-medium tracking-tight text-fg-subtle md:text-3xl">
              {t}
              <span className="size-1.5 rounded-full bg-primary/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((group, i) => (
          <Reveal key={group.group} delay={0.06 * i}>
            <SpotlightCard className="h-full p-6">
              <p className="mb-1 font-mono text-xs text-primary">0{i + 1}</p>
              <h3 className="mb-5 text-lg font-semibold">{group.group}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
