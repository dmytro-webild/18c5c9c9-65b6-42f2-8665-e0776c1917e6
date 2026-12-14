import { useState, useEffect } from "react";
import GalleryNotchCases from "@/components/sections/gallery/GalleryNotchCases";

export default function ProjectsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const auth = sessionStorage.getItem("projects_auth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim().length > 0) {
      setIsAuthenticated(true);
      sessionStorage.setItem("projects_auth", "true");
      setError(false);
    } else {
      setError(true);
    }
  };

  const handleLock = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("projects_auth");
    setPasscode("");
  };

  if (!isAuthenticated) {
    return (
      <div className="relative isolate min-h-[75vh] flex flex-col items-center justify-center px-[var(--gutter)] pt-[calc(var(--section-space)+2rem)] pb-[var(--section-space)]">
        <div className="w-full max-w-md text-center">
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
            Private Archive
          </p>
          <h1 className="text-[length:var(--text-h1)] font-normal leading-[1.05] tracking-[-0.035em] mb-4">
            Selected work.
          </h1>
          <p className="text-[length:var(--text-body-lg)] text-muted-foreground mb-8">
            Not all work is public.
          </p>

          <form onSubmit={handleUnlock} className="flex flex-col gap-4">
            <div className="relative">
              <input
                type="password"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError(false);
                }}
                placeholder="Enter passcode"
                className="w-full rounded-[var(--radius-button)] border border-border bg-deep/5 px-4 py-3 text-center font-mono text-[length:var(--text-body)] tracking-widest text-foreground outline-none transition-colors focus:border-foreground"
                autoFocus
                required
              />
            </div>

            {error && (
              <p className="font-mono text-xs text-destructive">
                Invalid passcode. Please try again.
              </p>
            )}

            <button
              type="submit"
              className="btn-primary min-h-[2.75rem] w-full justify-center tracking-[0.125rem]"
            >
              <span className="btn-label">Enter</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[calc(var(--section-space)+2rem)] pb-[var(--section-space)]">
      <div className="w-[var(--container)] mx-auto mb-8 flex items-center justify-between border-b border-border/40 pb-6">
        <div>
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
            Confidential Access
          </p>
          <h1 className="text-[length:var(--text-h2)] font-normal leading-none tracking-[-0.035em]">
            Selected work.
          </h1>
        </div>
        <button
          onClick={handleLock}
          className="btn-secondary text-xs px-3 py-1.5"
        >
          <span className="btn-label">Lock Archive</span>
        </button>
      </div>

      <div id="private-gallery" data-webild-section="GalleryNotchCases">
        <GalleryNotchCases
          label="Private Archive"
          title="Confidential Commissions & Selected Works"
          ariaLabel="Private archive projects"
          items={[
            {
              tag: "Film",
              meta: "Archive 01",
              title: "Unproduced Screenplay",
              description: "A feature-length forensic drama examining systemic silence and institutional architecture.",
              imageSrc: "https://img.b2bpic.net/free-photo/photography-negative-background_23-2148132291.jpg",
              imageAlt: "Film negative strip details",
              href: "/inquiry"
            },
            {
              tag: "Literature",
              meta: "Archive 02",
              title: "IP Adaptation Architecture",
              description: "Multi-volume speculative prose framework structured for cinematic translation.",
              imageSrc: "https://img.b2bpic.net/free-photo/glasses-book-paper-glass-coffee_169016-29135.jpg",
              imageAlt: "Literary manuscripts and notes",
              href: "/inquiry"
            },
            {
              tag: "Forensic",
              meta: "Archive 03",
              title: "Narrative Audit & Profile",
              description: "Deep psychological profiling of key characters and structural pacing for an active international series.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-film-texture-details_23-2149368462.jpg",
              imageAlt: "Film texture and documentation",
              href: "/inquiry"
            },
            {
              tag: "Commission",
              meta: "Archive 04",
              title: "Private Literary Counsel",
              description: "Direct strategic collaboration with independent authors on narrative voice, cadence, and rights preservation.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-vintage-writing-love-letter_23-2150784419.jpg",
              imageAlt: "Archival paper and writing instruments",
              href: "/inquiry"
            }
          ]}
        />
      </div>
    </div>
  );
}
