import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href: string };

type CtaPathLinesProps = {
  title: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  ariaLabel?: string;
  className?: string;
};

const CtaPathLines = ({ title, primaryCta, secondaryCta, ariaLabel, className }: CtaPathLinesProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const longest = Math.max(7, ...title.split(/\s+/).map((w) => w.length));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative isolate text-accent-foreground", className)}>
      <TerminalNotch top={{ from: 1, to: -1 }} className="absolute inset-x-0 -bottom-[5rem] -top-5 -z-10 overflow-hidden bg-accent lg:-top-10" />
      <div className="mx-auto flex w-[var(--container)] flex-col items-center py-[clamp(7rem,13vw,12rem)] text-center [container-type:inline-size]">
        <TerminalTitleSweep
          text={title}
          from="color-mix(in srgb, var(--accent-foreground) 28%, var(--accent))"
          flash="var(--background)"
          final="var(--accent-foreground)"
          style={{ fontSize: `min(var(--text-h1), calc(150cqi / ${longest}))` }}
          className="max-w-[18ch] text-balance leading-[1] tracking-[-0.05em]"
        />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: kit.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
          className="mt-[clamp(2.5rem,5vw,4.5rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
        >
          <a href={primaryCta.href} className="btn-primary min-h-[3.6875rem] bg-deep px-[clamp(2rem,4vw,3.5rem)] tracking-[0.12375rem] text-deep-foreground before:bg-background hover:text-deep focus-visible:text-deep">
            <p className="btn-label">{primaryCta.text}</p>
          </a>
          {secondaryCta && (
            <a href={secondaryCta.href} className="btn-secondary min-h-[3.6875rem] bg-deep/10 px-[clamp(2rem,4vw,3.5rem)] tracking-[0.12375rem] text-accent-foreground before:bg-deep hover:text-accent focus-visible:text-accent">
              <p className="btn-label">{secondaryCta.text}</p>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default CtaPathLines;
