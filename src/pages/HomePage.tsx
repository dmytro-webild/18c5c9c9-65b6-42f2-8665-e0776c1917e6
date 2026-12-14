import { motion } from "motion/react";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col justify-center items-center px-[var(--gutter)] my-auto py-[var(--section-space)]">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="max-w-3xl mx-auto text-center space-y-10 sm:space-y-12"
      >
        <h1 className="text-[length:var(--text-h1)] font-serif font-normal tracking-[-0.03em] leading-[1.15] text-foreground">
          Creative counsel for work not yet meant to be seen.
        </h1>

        <p className="text-[length:var(--text-body-lg)] text-muted-foreground font-light tracking-wide max-w-xl mx-auto leading-relaxed">
          Private commissions and collaborations.
        </p>

        <p className="text-[length:var(--text-small)] text-muted-foreground/80 font-mono uppercase tracking-[0.2em]">
          All work is undertaken in strict confidence.
        </p>

        <div className="pt-6">
          <a
            href="/inquiry"
            className="btn-link text-[length:var(--text-body-lg)] font-serif italic tracking-wide text-foreground hover:text-accent-foreground"
          >
            By inquiry.
          </a>
        </div>
      </motion.div>
    </div>
  );
}
