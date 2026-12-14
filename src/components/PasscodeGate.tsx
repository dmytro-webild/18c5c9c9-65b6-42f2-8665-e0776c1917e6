import { useState, type FormEvent } from "react";

interface PasscodeGateProps {
  onUnlock: () => void;
  brandName?: string;
}

export default function PasscodeGate({
  onUnlock,
  brandName = "The Invisible Market",
}: PasscodeGateProps) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError("Please enter a passcode to continue");
      return;
    }
    onUnlock();
  };

  return (
    <div
      className="min-h-svh w-full flex flex-col items-center justify-center bg-background text-foreground px-6 py-12 relative isolate"
      data-webild-section="PasscodeGate"
    >
      <div className="w-full max-w-md mx-auto text-center flex flex-col items-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
          Confidential Access
        </span>

        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-foreground mb-8">
          {brandName}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-xs flex flex-col items-center gap-4"
        >
          <div className="w-full relative">
            <input
              type="password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter passcode"
              autoFocus
              className="w-full px-4 py-3 rounded-[var(--radius-button)] bg-card border border-border text-foreground placeholder:text-muted-foreground font-mono text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {error && (
            <p className="font-mono text-xs text-destructive animate-fade-in">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-[var(--radius-button)] bg-primary text-primary-foreground font-mono text-xs uppercase tracking-[0.15em] font-medium hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
          >
            Enter
          </button>
        </form>

        <p className="mt-12 font-mono text-[11px] text-muted-foreground tracking-wider uppercase">
          Passcode Protected Portal
        </p>
      </div>
    </div>
  );
}
