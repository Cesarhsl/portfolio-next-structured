"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { useIntro } from "@/components/providers";
import { EASE_FLUID } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
};

/** Revela o conteúdo ao entrar na tela — só depois que a intro terminar. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const { ready } = useIntro();
  const Comp = motion[as] as typeof motion.div;

  return (
    <Comp
      ref={ref as React.Ref<HTMLDivElement>}
      data-reveal
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      animate={ready && inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.9, delay, ease: EASE_FLUID }}
    >
      {children}
    </Comp>
  );
}
