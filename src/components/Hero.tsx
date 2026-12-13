import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Github, Linkedin, Mail, Phone } from "lucide-react";
import { SOCIAL_LINKS } from "../data/portfolio";

export function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Directional contrast scrim so hero typography stays razor-sharp over the animated portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050507]/70 via-[#050507]/45 to-[#050507]/75 lg:bg-gradient-to-r lg:from-[#050507]/88 lg:via-[#050507]/52 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-2xl flex-col items-start"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#0B0B10]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-200">
              HELLO, I&apos;M MUBASHIR MOMIN
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[3.65rem]">
            Building Intelligent Solutions Through{" "}
            <span className="text-accent-soft">Code.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-zinc-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
            I&apos;m a Computer Engineering student passionate about Software
            Development, Artificial Intelligence, and Machine Learning. I enjoy
            building practical applications, exploring emerging technologies,
            and solving real-world problems through code.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-zinc-950 shadow-lg shadow-black/30 transition-all duration-200 hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#0B0B10]/70 px-5 py-3 text-sm font-medium text-zinc-100 backdrop-blur-md transition-all duration-200 hover:border-white/35 hover:bg-[#13131A]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Get In Touch
            </a>
            <a
              href={SOCIAL_LINKS.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/15 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-accent hover:bg-accent/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText className="h-4 w-4 text-accent-soft" />
              <span>Resume</span>
            </a>
          </div>

          {/* Social & Quick Contact Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0B0B10]/70 text-zinc-300 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-[#14141C]/90 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0B0B10]/70 text-zinc-300 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-[#14141C]/90 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              aria-label="Send email to Mubashir Momin"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0B0B10]/70 text-zinc-300 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-[#14141C]/90 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
            <a
              href={SOCIAL_LINKS.phoneHref}
              aria-label={`Call ${SOCIAL_LINKS.phone}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0B0B10]/70 px-3.5 font-mono text-xs text-zinc-300 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-[#14141C]/90 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent-soft" />
              <span>{SOCIAL_LINKS.phone}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Minimal scroll cue */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 transition-opacity duration-500 md:flex ${
          hasScrolled ? "opacity-0" : "opacity-80"
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
          Scroll
        </span>
        <span className="h-7 w-px bg-gradient-to-b from-zinc-400 to-transparent" />
      </div>
    </section>
  );
}
