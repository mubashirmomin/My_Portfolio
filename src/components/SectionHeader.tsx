import { motion, useReducedMotion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-2xl"
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-soft drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-[15px] leading-relaxed text-zinc-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
