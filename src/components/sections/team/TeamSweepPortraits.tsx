import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TeamMember = { name: string; role: string; imageSrc: string; imageAlt?: string };

type TeamSweepPortraitsProps = {
  label?: string;
  title: string;
  description?: string;
  items: TeamMember[];
  ariaLabel?: string;
  className?: string;
};

const TypedRole = ({ text, replay }: { text: string; replay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  useEffect(() => {
    const root = ref.current;
    if (!root || reduce || !inView) return;
    const step = replay ? 25 : 50;
    const chars = Array.from(root.querySelectorAll<HTMLElement>("[data-char]"));
    const animations = chars.map((el, i) =>
      el.animate(
        i % 2
          ? [{ opacity: 0 }, { opacity: 1, offset: 0.01 }, { opacity: 1 }]
          : [
              { opacity: 0, backgroundColor: "currentColor" },
              { opacity: 1, backgroundColor: "currentColor", offset: 0.01 },
              { opacity: 1, backgroundColor: "currentColor", offset: 0.7 },
              { opacity: 1, backgroundColor: "transparent" },
            ],
        { duration: 90, delay: i * step, fill: "backwards" },
      ),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [inView, reduce, replay, text]);

  return (
    <div ref={ref} className="font-mono text-[length:var(--text-label)] font-semibold leading-[1.5] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere] [text-transform:var(--label-case)]">
      <p className="sr-only">{text}</p>
      <div aria-hidden="true">
        {Array.from(text).map((char, i) => (
          <div key={i} data-char="" className="inline whitespace-pre-wrap">
            {char}
          </div>
        ))}
      </div>
    </div>
  );
};

const TeamSweepPortraits = ({ label, title, description, items, ariaLabel, className }: TeamSweepPortraitsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [hovered, setHovered] = useState<Record<number, number>>({});
  const wide = items.length % 4 === 0;
  const colsLg = wide ? 4 : 3;
  const pad2 = items.length % 2;
  const padLg = (colsLg - (items.length % colsLg)) % colsLg;
  const pads = Math.max(pad2, padLg);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto mb-[clamp(3rem,6vw,5.5rem)] flex max-w-[60rem] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <TerminalTitleSweep
            text={title}
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {description && (
            <p className="mt-[clamp(0.5rem,1vw,0.75rem)] max-w-[40rem] text-balance text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        <ul className={cn("grid grid-cols-2 border-l border-t border-border", wide ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {items.map((item, index) => (
            <motion.li
              key={index}
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: kit.base, ease: kit.ease, delay: (index % 4) * 0.08 }}
              onMouseEnter={() => setHovered((state) => ({ ...state, [index]: (state[index] ?? 0) + 1 }))}
              className="relative flex min-w-0 flex-col border-b border-r border-border p-[clamp(0.75rem,1.6vw,1.5rem)] pb-[clamp(1.25rem,2.4vw,2rem)] text-center"
            >
              <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[1] size-3 -translate-x-1/2 -translate-y-1/2">
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[color-mix(in_srgb,var(--foreground)_45%,var(--background))]" />
                <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[color-mix(in_srgb,var(--foreground)_45%,var(--background))]" />
              </div>
              <TerminalReveal delay={(index % 4) * 0.08}>
                <TerminalNotch top={{ size: 0.45, position: index % 2 ? 0.35 : 0.65, from: 1, to: -1 }} depth={12} radius={8} cornerRadius={8} className="aspect-square w-full">
                  <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                </TerminalNotch>
              </TerminalReveal>
              <h3 className="mt-[clamp(1rem,1.6vw,1.5rem)] text-balance text-[length:calc(var(--text-body-lg)*1.05)] leading-[1.3] tracking-[-0.01em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">
                {item.name}
              </h3>
              <div className="mt-2">
                <TypedRole text={item.role} replay={hovered[index] ?? 0} />
              </div>
            </motion.li>
          ))}
          {Array.from({ length: pads }, (_, k) => (
            <li
              key={`pad-${k}`}
              aria-hidden="true"
              className={cn("relative border-b border-r border-border", k < pad2 ? "block" : "hidden", k < padLg ? "lg:block" : "lg:hidden")}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamSweepPortraits;
