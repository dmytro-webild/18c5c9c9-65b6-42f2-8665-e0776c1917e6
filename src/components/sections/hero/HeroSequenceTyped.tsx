import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroSequenceTypedProps = {
  label?: string;
  title?: string;
  lines: string[];
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  scrollHint?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const HeroSequenceTyped = ({
  label,
  title,
  lines,
  imageSrc,
  imageAlt = "",
  videoSrc,
  primaryButton,
  secondaryButton,
  introDelay = 0.4,
  ariaLabel,
  className,
}: HeroSequenceTypedProps) => {
  const reduce = Boolean(useReducedMotion());
  const shown = lines.filter((line) => line.trim());
  const heading = title?.trim() || shown[0] || "";
  const hasButtons = Boolean(primaryButton || secondaryButton);

  return (
    <section
      aria-label={ariaLabel ?? heading ?? "Hero"}
      className={cn("relative z-[2] h-svh max-h-svh w-full overflow-hidden bg-background text-deep-foreground", className)}
    >
      <TerminalNotch bottom={{}} className="h-full bg-deep">
        <div className="relative h-full w-full overflow-hidden text-white flex items-center justify-center">
          {/* Background image/video with atmospheric overlay */}
          <div className="absolute inset-0 size-full overflow-hidden">
            {videoSrc ? (
              <video
                src={videoSrc}
                poster={imageSrc}
                autoPlay
                muted
                loop
                playsInline
                aria-label={imageAlt || undefined}
                className="size-full object-cover scale-105"
              />
            ) : (
              <Media
                src={imageSrc}
                alt={imageAlt}
                decoding="async"
                fetchPriority="high"
                className="size-full object-cover scale-105"
              />
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
          </div>

          {/* Centered Content - Restricted strictly to 1 viewport */}
          <div className="relative z-10 flex w-full max-w-[var(--max-w)] flex-col items-center justify-center px-[var(--gutter)] py-12 text-center">
            {label && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
                className="mb-[clamp(1rem,2vw,1.75rem)] flex items-center gap-[0.625rem]"
              >
                <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
                <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-white/80">
                  {label}
                </p>
              </motion.div>
            )}

            {/* Display primary copy lines */}
            <div className="flex flex-col items-center gap-[clamp(0.75rem,1.5vw,1.25rem)] max-w-4xl">
              {shown.map((line, idx) => {
                if (idx === 0) {
                  return (
                    <motion.h1
                      key={idx}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 1,
                        ease: EXPO_OUT,
                        delay: introDelay + 0.15 * (idx + 1),
                      }}
                      className="text-[length:min(var(--text-h1),7.5vw)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-white text-balance"
                    >
                      {line}
                    </motion.h1>
                  );
                }
                if (idx === 1) {
                  return (
                    <motion.p
                      key={idx}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 1,
                        ease: EXPO_OUT,
                        delay: introDelay + 0.15 * (idx + 1),
                      }}
                      className="text-[length:min(var(--text-h3),4.5vw)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] leading-[1.2] tracking-[-0.02em] text-white/90 text-balance"
                    >
                      {line}
                    </motion.p>
                  );
                }
                return (
                  <motion.p
                    key={idx}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      ease: EXPO_OUT,
                      delay: introDelay + 0.15 * (idx + 1),
                    }}
                    className="text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.01em] text-white/75 text-balance"
                  >
                    {line}
                  </motion.p>
                );
              })}
            </div>

            {/* Action buttons */}
            {hasButtons && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: EXPO_OUT,
                  delay: introDelay + 0.15 * (shown.length + 1),
                }}
                className="mt-[clamp(2rem,4vw,3.25rem)] flex w-full flex-col items-center justify-center gap-[0.75rem] sm:w-auto sm:flex-row"
              >
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="btn-primary min-h-[3.25rem] w-full px-[clamp(1.75rem,3.5vw,2.75rem)] tracking-[0.12375rem] sm:w-auto"
                  >
                    <span className="btn-label">{primaryButton.text}</span>
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="btn-secondary min-h-[3.25rem] w-full border border-white/20 text-white hover:border-white/40 px-[clamp(1.75rem,3.5vw,2.75rem)] tracking-[0.12375rem] sm:w-auto"
                  >
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </TerminalNotch>
    </section>
  );
};

export default HeroSequenceTyped;
