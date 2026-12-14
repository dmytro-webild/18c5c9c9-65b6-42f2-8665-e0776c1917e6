import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type Cta = { text: string; href: string };

type CtaPathLinesProps = {
  title: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  ariaLabel?: string;
  className?: string;
};

export default function CtaPathLines({
  title,
  primaryCta,
  secondaryCta,
  ariaLabel,
  className,
}: CtaPathLinesProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const open = useTransform(scrollYProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v / 0.45))));
  const turn = useTransform(scrollYProgress, (v) => (reduce ? 0 : v * 180));

  return (
    <section ref={ref} aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] text-center backdrop-blur-[14px] lg:p-8">
        <div aria-hidden="true" className="relative flex h-5 w-full items-center justify-center">
          <motion.div style={{ scaleX: open }} className="absolute left-0 top-1/2 h-px w-1/3 origin-left bg-border will-change-transform" />
          <motion.div style={{ scaleX: open }} className="absolute right-0 top-1/2 h-px w-1/3 origin-right bg-border will-change-transform" />
          <motion.svg style={{ rotate: turn }} viewBox="0 0 22 22" className="size-5 will-change-transform">
            <path d="M11 2v18M2 11h18M4.636 4.636l12.728 12.728M4.636 17.364L17.364 4.636" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </motion.svg>
        </div>

        <BlurReveal as="h2" words={title} stagger={0.08} className="max-w-[20ch] text-balance text-[length:var(--text-display)] font-light" />

        <BlurReveal delay={0.3} className="flex w-full flex-col items-stretch gap-2.5 sm:flex-row lg:w-auto lg:items-center">
          {primaryCta && (
            <StarButton text={primaryCta.text} href={primaryCta.href} className="w-full sm:w-auto" />
          )}
          {secondaryCta && (
            <a href={secondaryCta.href} className="btn-secondary w-full justify-center sm:w-auto">
              <p className="btn-label">{secondaryCta.text}</p>
            </a>
          )}
        </BlurReveal>
      </div>
    </section>
  );
}
