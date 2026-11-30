"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";

const channels = [
  { label: "LinkedIn", value: "César Lima", href: site.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", value: site.phone, href: site.whatsapp, Icon: WhatsappIcon },
  { label: "GitHub", value: "@Cesarhsl", href: site.github, Icon: GithubIcon },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contato" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="animate-aurora pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow-a),transparent)] opacity-70"
      />

      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="text-primary">06</span>
            <span className="h-px w-8 bg-line-strong" />
            Contato
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="text-display max-w-4xl">
            Vamos construir algo <span className="serif-accent text-primary">inteligente</span>?
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-8 max-w-xl text-lg text-fg-muted">
            Aberto a conversas sobre IA aplicada, agentes, integrações e liderança técnica. Respondo rápido por e-mail ou
            WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-12 flex flex-wrap items-center gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-primary h-14 px-7 text-base">
            <Mail className="size-4" />
            {site.email}
          </a>
          <button type="button" onClick={copy} className="btn btn-ghost h-14 w-14 !px-0" aria-label="Copiar e-mail">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "ok" : "copy"}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? "E-mail copiado" : ""}
          </span>
        </Reveal>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ label, value, href, Icon }, i) => (
            <Reveal as="li" key={label} delay={0.05 * i} className="bg-bg">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 p-6 transition-colors duration-300 hover:bg-surface"
              >
                <Icon className="size-5 text-fg-subtle transition-colors group-hover:text-primary" />
                <span className="min-w-0">
                  <span className="block text-xs text-fg-subtle">{label}</span>
                  <span className="block truncate font-medium">{value}</span>
                </span>
                <ArrowUpRight className="ml-auto size-4 text-fg-subtle transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.15} className="bg-bg">
            <div className="flex h-full items-center gap-4 p-6">
              <MapPin className="size-5 text-fg-subtle" />
              <span>
                <span className="block text-xs text-fg-subtle">Localização</span>
                <span className="block font-medium">{site.location}</span>
              </span>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
