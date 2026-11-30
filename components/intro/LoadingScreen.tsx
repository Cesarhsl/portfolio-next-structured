"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, animate } from "motion/react";
import { useLenis } from "lenis/react";
import { useIntro } from "@/components/providers";
import { EASE_FLUID } from "@/lib/utils";

const SEEN_KEY = "cl-intro-seen";

/**
 * Tela de abertura. O conteúdo da página já está no HTML por baixo dela
 * (bom para SEO e prévias de link); ela só segura as animações de entrada
 * até que fontes e layout estejam prontos.
 */
export function LoadingScreen() {
  const { ready, finish } = useIntro();
  const lenis = useLenis();
  const [visible, setVisible] = useState(true);
  const progress = useMotionValue(0);
  const percent = useTransform(progress, (v) => `${Math.round(v)}%`);
  const width = useTransform(progress, (v) => `${v}%`);
  const pathLength = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    lenis?.stop();
  }, [lenis]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0.2 : seen ? 0.7 : 1.5;

    let cancelled = false;
    const controls = animate(progress, 100, { duration, ease: [0.65, 0, 0.35, 1] });

    Promise.all([controls.finished, document.fonts?.ready ?? Promise.resolve()]).then(() => {
      if (!cancelled) setVisible(false);
    });

    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [progress]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        lenis?.start();
        finish();
      }}
    >
      {visible && !ready && (
        <motion.div
          id="intro"
          key="intro"
          role="status"
          aria-label="Carregando portfólio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: EASE_FLUID }}
        >
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            <div className="animate-aurora absolute -left-1/4 -top-1/4 size-[60vmax] rounded-full bg-[var(--glow-a)] blur-[120px]" />
            <div className="animate-aurora absolute -bottom-1/4 -right-1/4 size-[50vmax] rounded-full bg-[var(--glow-b)] blur-[120px] [animation-delay:-8s]" />
          </div>

          <motion.div
            className="relative flex flex-col items-center gap-8"
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_FLUID }}
          >
            <svg width="128" height="128" viewBox="0 0 128 128" aria-hidden>
              <circle cx="64" cy="64" r="60" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
              <motion.circle
                cx="64"
                cy="64"
                r="60"
                fill="none"
                stroke="url(#introGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength, rotate: -90, transformOrigin: "center" }}
              />
              <defs>
                <linearGradient id="introGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
              <text
                x="64"
                y="66"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="var(--fg)"
                style={{ fontSize: 42, fontWeight: 600, letterSpacing: "-0.05em", fontFamily: "var(--font-sans)" }}
              >
                CL
              </text>
            </svg>

            <div className="flex w-56 flex-col gap-3">
              <div className="h-px w-full overflow-hidden bg-line-strong">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-accent"
                  style={{ width }}
                />
              </div>
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                <span>Inicializando agentes</span>
                <motion.span className="tabular-nums text-fg">{percent}</motion.span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
