"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, Loader2, Sparkles, User } from "lucide-react";
import { EASE_FLUID, cn } from "@/lib/utils";

const QUESTION = "Oi! Como funciona a contemplação do meu consórcio?";
const ANSWER =
  "A contemplação acontece por sorteio ou lance nas assembleias mensais. Seu contrato está ativo e em dia — quer que eu envie as datas das próximas assembleias?";

const STEPS = [
  { call: "rag.search", arg: '"regras de contemplação"', result: "3 trechos · score 0.82" },
  { call: "crm.getContrato", arg: "#4821", result: "ativo · em dia" },
  { call: "llm.generate", arg: "contexto + histórico", result: "resposta fundamentada" },
];

/**
 * Demonstração ilustrativa de um agente de atendimento:
 * pergunta → recuperação (RAG) → consulta ao CRM → resposta do LLM.
 */
export function AgentDemo({ start }: { start: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  // 0 = vazio · 1 = pergunta · 2..4 = ferramentas · 5 = resposta
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState(0);
  const [cycle, setCycle] = useState(0);
  const running = start && inView;

  useEffect(() => {
    if (!running) return;
    const delays = [500, 900, 1100, 1100, 900];
    if (phase < 5) {
      const t = setTimeout(() => setPhase((p) => p + 1), delays[phase]);
      return () => clearTimeout(t);
    }
    if (typed < ANSWER.length) {
      const t = setTimeout(() => setTyped((n) => Math.min(ANSWER.length, n + 2)), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setPhase(0);
      setTyped(0);
      setCycle((c) => c + 1);
    }, 4200);
    return () => clearTimeout(t);
  }, [running, phase, typed]);

  return (
    <div ref={ref} className="relative min-w-0">
      <div aria-hidden className="absolute -inset-y-8 inset-x-0 -z-10 rounded-[2.5rem] sm:-inset-8 bg-[radial-gradient(closest-side,var(--glow-a),transparent)] blur-2xl" />

      <div className="card overflow-hidden !rounded-3xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="font-mono text-[11px] text-fg-subtle">agente-atendimento.ts</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
            <span className="size-1.5 rounded-full bg-primary" /> live
          </span>
        </div>

        <div key={cycle} className="flex min-h-[25rem] flex-col gap-4 p-5 sm:p-6" aria-hidden>
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_FLUID }}
                className="flex items-start gap-3 self-end"
              >
                <p className="max-w-[16rem] rounded-2xl rounded-tr-md bg-fg px-4 py-2.5 text-sm text-bg">{QUESTION}</p>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-fg-muted">
                  <User className="size-3.5" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex min-w-0 flex-col gap-2 pl-10">
            {STEPS.map((s, i) => {
              const visible = phase >= i + 2;
              const done = phase > i + 2;
              return (
                <AnimatePresence key={s.call}>
                  {visible && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, ease: EASE_FLUID }}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/60 px-3 py-2 font-mono text-[11.5px]"
                    >
                      {done ? (
                        <Check className="size-3.5 shrink-0 text-primary" />
                      ) : (
                        <Loader2 className="size-3.5 shrink-0 animate-spin text-accent" />
                      )}
                      <span className="min-w-0 truncate">
                        <span className="text-fg">{s.call}</span>
                        <span className="text-fg-subtle">({s.arg})</span>
                      </span>
                      <span className={cn("ml-auto hidden whitespace-nowrap sm:inline", done ? "text-primary" : "text-fg-subtle")}>
                        {done ? s.result : "…"}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              );
            })}
          </div>

          <AnimatePresence>
            {phase >= 5 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_FLUID }}
                className="flex items-start gap-3"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-fg">
                  <Sparkles className="size-3.5" />
                </span>
                <p className="max-w-[20rem] rounded-2xl rounded-tl-md border border-line bg-bg-elevated px-4 py-2.5 text-sm leading-relaxed text-fg">
                  {ANSWER.slice(0, typed)}
                  {typed < ANSWER.length && (
                    <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-primary" />
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-fg-subtle">
          <span>LLM · RAG · CRM</span>
          <span>demonstração ilustrativa</span>
        </div>
      </div>
    </div>
  );
}
