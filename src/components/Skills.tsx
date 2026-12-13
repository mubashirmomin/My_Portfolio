import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, BrainCircuit, Code2, Layers, Terminal } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolio";
import { SectionHeader } from "./SectionHeader";

const CATEGORY_ICONS = {
  code: Code2,
  chart: BarChart3,
  brain: BrainCircuit,
  layers: Layers,
  terminal: Terminal,
};

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Capabilities"
          title="Technical Skills"
          description="Core languages, machine learning methods, analytical tooling, and full-stack technologies I work with."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon];
            const isWide = idx === 3;
            return (
              <motion.div
                key={category.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-6 backdrop-blur-md transition-all duration-200 hover:border-white/[0.18] hover:bg-[#111118]/88 ${
                  isWide ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-zinc-500">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors group-hover:border-white/[0.12] group-hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
