import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import Media from "@/components/kit/Media";

type Button = { text: string; href: string };

type HeroSequenceTypedProps = {
  label?: string;
  title?: string;
  lines?: string[];
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  scrollHint?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

export default function HeroSequenceTyped({
  label = "",
  title = "",
  lines = [],
  imageSrc,
  imageAlt = "",
  videoSrc,
  scrollHint,
  primaryButton,
  secondaryButton,
  introDelay = 0.4,
  ariaLabel,
  className,
}: HeroSequenceTypedProps) {
  const displayTitle = title || (lines.length ? lines[0] : "");
  const description = lines.length && title ? lines.join(" ") : lines.slice(1).join(" ");
  const tags = label ? [label] : [];

  return (
    <section aria-label={ariaLabel ?? displayTitle ?? "Hero"} className={`relative min-h-[40rem] lg:min-h-svh overflow-x-clip ${className ?? ""}`}>
      {imageSrc && (
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30">
          {videoSrc ? (
            <video src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline className="size-full object-cover grayscale brightness-50" />
          ) : (
            <Media src={imageSrc} alt={imageAlt} className="size-full object-cover grayscale brightness-50" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
      )}
      <div className="mx-auto flex h-full min-h-[40rem] lg:min-h-svh w-[var(--container)] flex-col pb-12 pt-32 lg:pb-12 lg:pt-[15svh]">
        <BlurReveal as="h1" words={displayTitle} delay={introDelay} className="max-w-[14ch] text-balance text-[length:var(--text-display)] font-light tracking-[-0.035em]" />
        
        <div className="flex-1 min-h-[4rem]" />

        <div className="relative">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border" />
          <div className="flex flex-col gap-6 pt-6 lg:gap-8 lg:pt-7">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.15} className="max-w-[28rem] text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.4] tracking-[var(--label-tracking)] text-muted-foreground">
                {description}
              </BlurReveal>
            )}
            
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              {(tags.length > 0 || scrollHint) && (
                <BlurReveal delay={introDelay + 0.3} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground">
                  {tags.map((tag) => (
                    <p key={tag} className="whitespace-nowrap uppercase tracking-[var(--label-tracking)]">{tag}</p>
                  ))}
                  {scrollHint && (
                    <p className="whitespace-nowrap uppercase tracking-[var(--label-tracking)] opacity-70">
                      {tags.length > 0 && "· "}
                      {scrollHint}
                    </p>
                  )}
                </BlurReveal>
              )}

              <BlurReveal delay={introDelay + 0.45} className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary w-full justify-center sm:w-auto">
                    <p className="btn-label">{secondaryButton.text}</p>
                  </a>
                )}
                {primaryButton && (
                  <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full sm:w-auto" />
                )}
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
