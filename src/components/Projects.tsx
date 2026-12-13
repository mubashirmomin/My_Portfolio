import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import { ProjectIllustration } from "./ProjectIllustration";
import { SectionHeader } from "./SectionHeader";

export function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Selected Work"
          title="Featured Projects"
          description="Practical software, machine learning, and AIoT systems engineered end-to-end."
        />

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0B10]/82 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.2] hover:bg-[#111118]/90"
            >
              <div>
                {/* Technical Architecture Visual */}
                <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.07] bg-[#07070A]/85">
                  <ProjectIllustration variant={project.variant} />
                  <div className="absolute left-4 top-3.5 inline-flex items-center gap-2 rounded-md border border-white/10 bg-canvas/85 px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-mono text-[11px] font-medium text-accent-soft">
                      {project.index}
                    </span>
                    <span className="text-[11px] font-medium text-zinc-400">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-accent-soft">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                      Key Contributions
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {project.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-zinc-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-soft"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-white/[0.07] px-6 py-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-between rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-100 transition-all duration-200 hover:border-accent/50 hover:bg-accent/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
