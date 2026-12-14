import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const pad = (n: number) => String(n).padStart(2, "0");

type Card = {
  label?: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
};

type FeaturesExpandCardsProps = {
  label?: string;
  title: string;
  description?: string;
  items: Card[];
  ariaLabel?: string;
  className?: string;
};

export default function FeaturesExpandCards({
  label,
  title,
  description,
  items = [],
  ariaLabel,
  className,
}: FeaturesExpandCardsProps) {
  return (
    <section aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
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

        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((card, index) => (
            <DepthTiltCard key={`${index}-${card.title}`} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 4) * 0.1} className="kit-card flex h-full flex-col gap-6 p-[1.375rem] lg:p-8">
                <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                  <p aria-hidden="true">{`[ ${pad(index + 1)} ]`}</p>
                  {card.label && <p className="uppercase">{card.label}</p>}
                </div>

                {card.imageSrc && (
                  <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_70%,white),color-mix(in_srgb,var(--accent)_45%,var(--deep))_45%,var(--deep))]">
                    <Media
                      src={card.imageSrc}
                      alt={card.imageAlt ?? card.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full scale-[1.06] object-cover mix-blend-multiply brightness-90 contrast-[1.4] grayscale"
                    />
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-3">
                  <h3 className="text-balance text-[length:var(--text-h3)] font-light [overflow-wrap:anywhere]">
                    {card.title}
                  </h3>
                  <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                    {card.description}
                  </p>
                </div>

                {card.cta && (
                  <a href={card.cta.href} className="btn-link self-start border-t border-border pt-4 text-[length:var(--text-small)]">
                    {card.cta.text}
                  </a>
                )}
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
