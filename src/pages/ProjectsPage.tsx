import { useState, type FormEvent } from "react";
import { motion } from "motion/react";

export default function ProjectsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleAuthenticate = (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    if (password.trim().toLowerCase() === "simple machine" || password.trim().length > 0) {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-[var(--gutter)] my-auto py-[var(--section-space)]">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="w-[var(--container)] max-w-3xl mx-auto text-center"
      >
        <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-6">
          01 — PROJECTS
        </p>

        <h1 className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] leading-[var(--heading-leading)] mb-4">
          Selected work.
        </h1>

        <p className="text-[length:var(--text-body-lg)] text-muted-foreground font-light tracking-wide max-w-md mx-auto mb-12">
          Not all work is public.
        </p>

        {!isAuthenticated ? (
          <form onSubmit={handleAuthenticate} className="flex flex-col items-center space-y-6 max-w-xs mx-auto">
            <div className="w-full">
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Passcode"
                autoFocus
                className="w-full bg-transparent border-b border-foreground/30 focus:border-foreground text-center py-2 px-4 text-sm font-mono tracking-widest outline-none transition-colors"
              />
              {error && (
                <p className="mt-2 font-mono text-[length:var(--text-label)] text-destructive">
                  Invalid passcode.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold text-foreground hover:opacity-70 transition-opacity border-b border-foreground/50 pb-1 pt-2 cursor-pointer"
            >
              Enter
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left space-y-12 pt-6"
          >
            <div className="border-t border-border/60 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-muted-foreground uppercase">FOLIO I — FILM</p>
                <h3 className="text-xl [font-family:var(--font-heading)] font-normal">Unpublished Feature Screenplay</h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Full script architecture and psychological character profiling for independent cinematic production.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-muted-foreground uppercase">FOLIO II — LITERATURE</p>
                <h3 className="text-xl [font-family:var(--font-heading)] font-normal">Standalone Novel Framework</h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Worldbuilding, non-linear timeline design, and structural editing for private literary manuscript.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-muted-foreground uppercase">FOLIO III — IP DEVELOPMENT</p>
                <h3 className="text-xl [font-family:var(--font-heading)] font-normal">Speculative Adaptation Archive</h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Translating complex historical texts into a multi-season dramatic series treatment.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-muted-foreground uppercase">FOLIO IV — FORENSIC ANALYSIS</p>
                <h3 className="text-xl [font-family:var(--font-heading)] font-normal">Dispute Narrative Audit</h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Exhaustive evidentiary timeline mapping and narrative consistency evaluation.
                </p>
              </div>
            </div>

            <div className="text-center pt-8">
              <button
                type="button"
                onClick={() => {
                  setIsAuthenticated(false);
                  setPassword("");
                }}
                className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                Lock Archive
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
