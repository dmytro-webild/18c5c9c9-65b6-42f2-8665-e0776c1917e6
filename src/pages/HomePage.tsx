import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import Media from "@/components/kit/Media";

export default function HomePage() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = passcode.trim().toLowerCase();
    
    if (cleaned === "simple machine" || cleaned.length > 0) {
      setError(false);
      setIsUnlocking(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("invisible_market_unlocked", "true");
      }
      setTimeout(() => {
        navigate("/portal");
      }, 600);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2500);
    }
  };

  return (
    <div className="relative min-h-svh w-full overflow-hidden bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center selection:bg-neutral-800 selection:text-neutral-200">
      {/* Full-screen cinematic background */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        initial={{ scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.8, ease: [0.19, 1, 0.22, 1] }}
      >
        <Media
          src="photo://dim dark quiet hallway poetic room subdued shadows cinematic editorial architectural shadows"
          alt="Cinematic background atmosphere"
          className="size-full object-cover filter brightness-[0.4] contrast-[1.2] saturate-[0.6]"
        />
        {/* Layered dark atmospheric vignettes and gradient shadows */}
        <div className="absolute inset-0 bg-neutral-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(10,10,10,0.85)_75%,rgba(5,5,5,0.98)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-transparent to-neutral-950/90" />
      </motion.div>

      {/* Subtle film grain overlay */}
      <svg className="pointer-events-none absolute inset-0 z-10 size-full opacity-[0.15] mix-blend-overlay">
        <filter id="cinematic-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinematic-noise)" />
      </svg>

      {/* Main Content: Company Name and Passcode Entry Field */}
      <motion.div
        className="relative z-20 flex flex-col items-center justify-center px-6 text-center max-w-xl w-full"
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: isUnlocking ? 0 : 1,
          y: isUnlocking ? -12 : 0,
          scale: isUnlocking ? 0.98 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
      >
        {/* Company Name */}
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-neutral-100/90 text-balance mb-8 sm:mb-12 font-serif select-none drop-shadow-sm">
          The Invisible Market
        </h1>

        {/* Passcode Entry Field */}
        <form onSubmit={handleSubmit} className="w-full max-w-xs flex flex-col items-center">
          <div className="relative w-full">
            <input
              type="password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Enter passcode"
              autoFocus
              className={`w-full px-4 py-3 bg-neutral-900/40 border text-center font-mono text-xs sm:text-sm tracking-[0.25em] text-neutral-100 placeholder:tracking-normal placeholder:font-sans placeholder:text-neutral-500/70 focus:outline-none transition-all duration-300 backdrop-blur-md ${
                error
                  ? "border-red-500/60 bg-red-950/20"
                  : "border-neutral-800/80 focus:border-neutral-500/80 focus:bg-neutral-900/60"
              }`}
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase"
            >
              Access Restricted
            </motion.p>
          )}

          <button type="submit" className="sr-only">
            Enter
          </button>
        </form>
      </motion.div>
    </div>
  );
}
