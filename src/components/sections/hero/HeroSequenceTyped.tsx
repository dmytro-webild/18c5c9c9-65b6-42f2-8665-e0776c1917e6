import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroSequenceTypedProps = {
  label?: string;
  title?: string;
  lines?: string[];
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  scrollHint?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
  singleScreen?: boolean;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const InWord = ({ word, index, total, progress, reduce }: { word: string; index: number; total: number; progress: MotionValue<number>; reduce: boolean }) => {
  const span = (total - 1) * 0.15 + 0.8;
  const local = useTransform(progress, (v) => clamp01((v * span - index * 0.15) / 0.8));
  const scale = useTransform(local, (t) => (reduce ? 1 : t));
  const filter = useTransform(local, (t) => (reduce ? "none" : `blur(${8 * (1 - t)}px)`));
  const color = useTransform(local, (t) => (t < 0.999 ? "var(--accent)" : "white"));
  return (
    <motion.div data-word className="inline-block whitespace-nowrap will-change-transform" style={{ scale, opacity: local, filter, color } as MotionStyle}>
      {word}
    </motion.div>
  );
};

const HeroSequenceTyped = ({
  label,
  title,
  lines = [],
  imageSrc,
  imageAlt = "",
  videoSrc,
  scrollHint = "Scroll to explore",
  primaryButton,
  secondaryButton,
  ariaLabel,
  className,
  singleScreen = false,
}: HeroSequenceTypedProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = Boolean(useReducedMotion());
  const shown = lines.filter((line) => line.trim()).slice(0, 3);
  const heading = title?.trim() || shown[0] || "";
  const statement = title?.trim() ? shown : shown.slice(1);
  const lineWords = statement.map((line) => line.split(/\s+/).filter(Boolean));
  const statementTotal = lineWords.reduce((sum, words) => sum + words.length, 0);
  const hasButtons = Boolean(primaryButton || secondaryButton);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const { scrollYProgress: exit } = useScroll({ target: sectionRef, offset: ["end end", "end start"] });
  const grow = useTransform(scrollYProgress, [0.3, 0.78], [0, 1]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.12, 1]);
  const mediaY = useTransform(exit, [0, 1], ["0%", "50%"]);
  const shade = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);

  let statementIndex = 0;

  return (
    <section ref={sectionRef} data-scene aria-label={ariaLabel ?? heading ?? "Hero"} className={cn("relative z-[2] bg-background text-deep-foreground", singleScreen && "h-full w-full overflow-hidden", className)}>
      <TerminalNotch bottom={singleScreen ? undefined : {}} className={cn("bg-deep", singleScreen ? "h-full w-full" : "-mb-[1.25rem] lg:-mb-[2.5rem]")}>
        <div className={cn("relative", singleScreen ? "h-full w-full" : statement.length ? "h-[260svh]" : "h-[160svh]")}>
          <div className={cn(singleScreen ? "relative h-full w-full" : "sticky top-0 h-svh min-h-[32rem]", "overflow-hidden text-white")}>
            <motion.div style={reduce ? undefined : ({ y: mediaY } as MotionStyle)} className="absolute inset-0">
              <motion.div style={{ scale: mediaScale }} className="size-full">
                {videoSrc ? (
                  <video src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline aria-label={imageAlt || undefined} className="size-full object-cover" />
                ) : (
                  <Media src={imageSrc} alt={imageAlt} decoding="async" fetchPriority="high" className="size-full object-cover" />
                )}
              </motion.div>
              <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
              <motion.div aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-black/45" />
            </motion.div>

            <div className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)] text-center z-10">
              {label && (
                <div className="mb-[clamp(0.75rem,1.4vw,1.25rem)]">
                  <div className="flex items-center gap-[0.625rem]">
                    <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
                    <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-white/80">{label}</p>
                  </div>
                </div>
              )}
              {heading && (
                <h1 className="relative max-w-[min(100%,13em)] text-[length:min(var(--text-display),12.5vw)] leading-[0.98] tracking-[-0.035em] text-balance font-heading text-white font-normal">
                  {heading}
                </h1>
              )}
              {hasButtons && (
                <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-col sm:flex-row gap-[0.5rem] justify-center">
                  {primaryButton && (
                    <a href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                      <p className="btn-label">{primaryButton.text}</p>
                    </a>
                  )}
                  {secondaryButton && (
                    <a href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] bg-background px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                      <p className="btn-label">{secondaryButton.text}</p>
                    </a>
                  )}
                </div>
              )}
              {!hasButtons && scrollHint && (
                <div className="mt-[clamp(1.5rem,3vw,2.5rem)]">
                  <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-white/80">{scrollHint}</p>
                </div>
              )}
            </div>

            {statement.length > 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-[var(--gutter)]">
                <div className="relative max-w-[min(100%,16em)] text-center text-[length:min(var(--text-h1),10.5vw)] leading-[1.08] tracking-[-0.035em] text-balance">
                  <p className="sr-only">{statement.join(" ")}</p>
                  {lineWords.map((words, l) => (
                    <div key={l} aria-hidden="true" className="block">
                      {words.map((word, i) => {
                        const index = statementIndex++;
                        return (
                          <div key={i} className="inline">
                            {i > 0 && " "}
                            <InWord word={word} index={index} total={statementTotal} progress={grow} reduce={reduce} />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </TerminalNotch>
    </section>
  );
};

export default HeroSequenceTyped;
