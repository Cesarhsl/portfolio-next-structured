import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({ index, eyebrow, title, description }: Props) {
  return (
    <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_minmax(0,28rem)] md:items-end">
      <Reveal>
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="text-primary">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {eyebrow}
        </p>
        <h2 className="text-h2">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="text-fg-muted md:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
