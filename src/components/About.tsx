import { motion, useReducedMotion } from "framer-motion";
import { Cpu, GraduationCap, MapPin } from "lucide-react";
import { ABOUT_CARDS, ABOUT_PARAGRAPHS } from "../data/portfolio";
import { SectionHeader } from "./SectionHeader";

const ICON_MAP = {
  graduation: GraduationCap,
  location: MapPin,
  cpu: Cpu,
};

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader eyebrow="01 / About" title="More About Me" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 rounded-2xl border border-white/[0.1] bg-[#0B0B10]/80 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] leading-[1.8] text-zinc-200 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Three Minimal Information Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_CARDS.map((card, idx) => {
              const Icon = ICON_MAP[card.icon];
              return (
                <motion.div
                  key={card.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-start gap-4 rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-5 backdrop-blur-md transition-colors duration-200 hover:border-white/[0.18] hover:bg-[#111118]/88"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                      {card.label}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-snug text-zinc-100">
                      {card.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
