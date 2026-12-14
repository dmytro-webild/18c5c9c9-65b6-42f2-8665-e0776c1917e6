import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";

type TestimonialNotchVideoProps = {
  label?: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  ariaLabel?: string;
  className?: string;
};

export default function TestimonialNotchVideo({
  label,
  quote,
  name,
  role,
  company,
  avatarSrc,
  avatarAlt,
  imageSrc,
  imageAlt = "",
  videoSrc,
  ariaLabel,
  className,
}: TestimonialNotchVideoProps) {
  const cleanQuote = quote.trim().replace(/^["“”']+|["“”']+$/g, "");
  const meta = [role, company].filter(Boolean).join(" · ");

  return (
    <section aria-label={ariaLabel ?? `Testimonial from ${name}`} className={`relative py-[var(--section-space)] ${className ?? ""}`}>
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,4vw,3.5rem)] p-[1.375rem] lg:p-10">
        {label && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {label}
          </BlurReveal>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <blockquote className="text-balance text-[length:var(--text-h2)] font-light leading-[1.2] [overflow-wrap:anywhere]">
              {`“${cleanQuote}”`}
            </blockquote>

            <div className="flex items-center gap-4 border-t border-border pt-6">
              {(avatarSrc || imageSrc) && (
                <div className="relative isolate size-12 shrink-0 overflow-hidden bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_70%,white),color-mix(in_srgb,var(--accent)_45%,var(--deep))_45%,var(--deep))]">
                  <Media
                    src={avatarSrc || imageSrc}
                    alt={avatarAlt || name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover mix-blend-multiply brightness-90 contrast-[1.4] grayscale"
                  />
                </div>
              )}
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-[length:var(--text-body-lg)] font-medium [overflow-wrap:anywhere]">{name}</p>
                {meta && (
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground [overflow-wrap:anywhere]">{meta}</p>
                )}
              </div>
            </div>
          </div>

          <div className="relative isolate aspect-[16/9] w-full overflow-hidden bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_70%,white),color-mix(in_srgb,var(--accent)_45%,var(--deep))_45%,var(--deep))] lg:col-span-5 lg:aspect-[4/3]">
            {videoSrc ? (
              <video src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline className="absolute inset-0 size-full object-cover mix-blend-multiply brightness-90 contrast-[1.4] grayscale" />
            ) : (
              <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover mix-blend-multiply brightness-90 contrast-[1.4] grayscale" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
