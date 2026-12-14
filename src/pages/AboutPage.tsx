import Media from "@/components/kit/Media";

export default function AboutPage() {
  return (
    <div className="pt-[calc(var(--section-space)+2rem)] pb-[var(--section-space)] px-[var(--gutter)]">
      <div className="w-[var(--container)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Photograph of Taylor Miller: above biography on mobile, alongside on desktop */}
          <div className="md:col-span-5 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-deep/5 aspect-[4/5] border border-border/40">
              <Media
                src="https://img.b2bpic.net/free-photo/front-view-woman-with-journal-home_23-2150416415.jpg"
                alt="Front view woman with journal at home"
                className="size-full object-cover object-top"
              />
            </div>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mt-3 text-center md:text-left">
              Taylor Miller — Founder & Creative Lead
            </p>
          </div>

          {/* Biography and Copy */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col gap-6">
            <h1 className="text-[length:var(--text-display)] font-normal leading-[0.98] tracking-[-0.035em]">
              Taylor Miller.
            </h1>

            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/90">
              Taylor Miller is a creative writer and entrepreneur. Years spent constructing legal arguments and developing stories led her to the same observation: the strongest ideas do not always win. The most visible voices are not always the most valuable.
            </p>

            <h2 className="text-[length:var(--text-h2)] font-normal leading-[1.15] tracking-[-0.03em] text-foreground py-2 border-y border-border/40 my-2">
              Why do some artists find an audience while others disappear?
            </h2>

            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/90">
              What survives is often determined by the structures surrounding the work rather than the work itself. Rather than confining herself to a single medium, she became interested in the systems connecting literature, film, publishing, development and artists’ rights.
            </p>

            <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/90">
              Her attention has since turned to creative ownership and cultivating a community of artists able to work on their own terms.
            </p>

            <p className="text-[length:var(--text-body-lg)] font-medium leading-[1.6] text-foreground pt-2">
              Invisible Market is an extension of that ambition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
