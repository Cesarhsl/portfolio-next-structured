"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";

type IntroState = { ready: boolean; finish: () => void };

const IntroContext = createContext<IntroState>({ ready: true, finish: () => {} });

/** `ready` vira true quando a tela de loading termina — as animações de entrada esperam por isso. */
export const useIntro = () => useContext(IntroContext);

export function Providers({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const finish = useCallback(() => setReady(true), []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, anchors: { offset: -88 } }}>
          <IntroContext.Provider value={{ ready, finish }}>{children}</IntroContext.Provider>
        </ReactLenis>
      </MotionConfig>
    </ThemeProvider>
  );
}
