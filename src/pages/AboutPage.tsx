import { motion } from "motion/react";
import Media from "@/components/kit/Media";

export default function AboutPage() {
  return (
    <div className="flex-1 flex flex-col justify-center px-[var(--gutter)] my-auto py-[var(--section-space)]">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="w-[var(--container)] max-w-5xl mx-auto space-y-12"
      >
        <div className="text-center md:text-left space-y-2">
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            02 — ABOUT
          </p>
          <h1 className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] leading-[var(--heading-leading)]">
            Taylor Miller
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Photograph: Above on mobile, left column on desktop */}
          <div className="md:col-span-5 w-full">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted/30">
              <Media
                src="https://img.b2bpic.net/free-photo/ai-generated-cute-girl-pic_23-2150649852.jpg"
                alt="Ai generated cute girl pic"
                className="h-full w-full object-cover grayscale opacity-90 transition-opacity duration-500 hover:opacity-100"
              />
            </div>
          </div>

          {/* Biography: Beside photograph on desktop */}
          <div className="md:col-span-7 space-y-6 text-[length:var(--text-body-lg)] text-foreground/90 leading-relaxed font-light">
            <p className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] leading-snug text-foreground">
              Taylor Miller provides creative counsel, narrative architecture, and structural analysis for work not yet meant to be seen.
            </p>

            <p>
              Working discreetly across cinema, literary fiction, and complex IP development, the practice specializes in unearthing hidden thematic depth, refining psychological character motivations, and constructing non-linear storytelling frameworks.
            </p>

            <p>
              Collaborations are undertaken in strict confidence with authors, film directors, producers, and legal counsel. Every commission remains undisclosed to preserve absolute artistic and commercial privacy.
            </p>

            <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row gap-6 font-mono text-muted-foreground">
              <div>
                <span className="block text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/70 mb-1">Focus</span>
                <span className="text-[length:var(--text-small)]">Screenwriting, IP Architecture & Prose</span>
              </div>
              <div>
                <span className="block text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/70 mb-1">Practice</span>
                <span className="text-[length:var(--text-small)]">Confidential Creative Counsel</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
