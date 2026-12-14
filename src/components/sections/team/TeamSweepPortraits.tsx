import BlurReveal from "@/components/kit/BlurReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const pad = (n: number) => String(n).padStart(2, "0");

type TeamMember = { name: string; role: string; imageSrc: string; imageAlt?: string };

type TeamSweepPortraitsProps = {
  label?: string;
  title: string;
  description?: string;
  items: TeamMember[];
  ariaLabel?: string;
  className?: string;
};

export default function TeamSweepPortraits({
  label = "",
  title = "",
  description,
  items = [],
  ariaLabel,
  className,
}: TeamSweepPortraitsProps) {
  return (
    <section aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4">
          {label && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {label}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-3 xl:grid-cols-6">
          {items.map((item, index) => (
            <li key={`${index}-${item.name}`} className="flex min-w-0 flex-col gap-4">
              <div className="relative">
                <ImageScrollParallax
                  imageSrc={item.imageSrc}
                  imageAlt={item.imageAlt ?? item.name}
                  strength={index % 2 === 0 ? 0.08 : 0.2}
                  className="isolate aspect-[4/5] rounded-none bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_70%,white),color-mix(in_srgb,var(--accent)_45%,var(--deep))_45%,var(--deep))] [&_img]:object-[50%_30%] [&_img]:mix-blend-multiply [&_img]:brightness-90 [&_img]:contrast-[1.4] [&_img]:grayscale"
                />
                <p aria-hidden="true" className="absolute bottom-3 left-3.5 font-mono text-[length:var(--text-label)] text-white/80">{`[ ${pad(index + 1)} ]`}</p>
              </div>
              <BlurReveal delay={(index % 4) * 0.1} className="flex flex-col gap-1 border-t border-border pt-3">
                <p className="text-[length:var(--text-body-lg)] font-light [overflow-wrap:anywhere]">{item.name}</p>
                <p className="text-[length:var(--text-small)] text-muted-foreground [overflow-wrap:anywhere]">{item.role}</p>
              </BlurReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
