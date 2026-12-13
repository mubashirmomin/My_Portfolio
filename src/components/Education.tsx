import { motion, useReducedMotion } from "framer-motion";
import { Award, Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION_TIMELINE } from "../data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Education Vertical Timeline */}
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="04 / Academic" title="Education" />

            <div className="relative pl-6 sm:pl-8">
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-px bg-white/[0.1]"
              />

              <div className="space-y-8">
                {EDUCATION_TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.degree}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-8 ${
                        item.current
                          ? "border-accent bg-accent/25"
                          : "border-white/25 bg-canvas"
                      }`}
                    >
                      {item.current && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
                      )}
                    </span>

                    <div className="rounded-xl border border-white/[0.1] bg-[#0B0B10]/80 p-6 backdrop-blur-md transition-colors duration-200 hover:border-white/[0.18] hover:bg-[#111118]/88">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                          <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                          {item.period}
                        </span>

                        <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200">
                          {item.scoreLabel}:{" "}
                          <span className="font-semibold text-accent-soft">
                            {item.scoreValue}
                          </span>
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-white">
                        {item.degree}
                      </h3>

                      <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-zinc-400">
                        <GraduationCap className="h-4 w-4 shrink-0 text-zinc-500" />
                        <span>{item.institution}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="05 / Credentials" title="Certifications" />

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <motion.div
                  key={cert.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0B10]/80 p-7 backdrop-blur-md transition-colors duration-200 hover:border-accent/40 hover:bg-[#111118]/88"
                >
                  {/* Certificate subtle corner framing */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-white/[0.07]"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent-soft">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent-soft" />
                        Verified Coursework
                      </span>
                    </div>

                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      Certificate of Completion
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold text-white">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-accent-soft">
                      {cert.issuer}
                    </p>

                    <div className="mt-6 border-t border-white/[0.07] pt-4">
                      <p className="font-mono text-xs text-zinc-400">
                        Focus: {cert.domain}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
