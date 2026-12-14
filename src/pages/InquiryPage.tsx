import { motion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";

export default function InquiryPage() {
  const form = useSiteForm();

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-[var(--gutter)] my-auto py-[var(--section-space)]">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="w-[var(--container)] max-w-xl mx-auto text-center"
      >
        <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-6">
          03 — INQUIRY
        </p>

        <h1 className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] leading-[var(--heading-leading)] mb-4">
          Initiate correspondence.
        </h1>

        <p className="text-[length:var(--text-body-lg)] text-muted-foreground font-light tracking-wide max-w-md mx-auto mb-12">
          All inquiries are received under strict confidence.
        </p>

        {form.sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 border border-border/80 rounded-[var(--radius-card)] bg-muted/20 text-center space-y-4"
          >
            <p className="[font-family:var(--font-heading)] text-xl text-foreground">Correspondence Received</p>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Thank you. Your inquiry has been transmitted securely and will be reviewed with complete confidentiality.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={form.onSubmit} className="text-left space-y-8">
            {form.honeypot}

            <div className="space-y-2">
              <label htmlFor="email" className="block font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Email address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder=""
                className="w-full bg-transparent border-b border-border/80 focus:border-foreground py-3 text-[length:var(--text-body)] font-sans outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Describe the nature of your project or inquiry..."
                className="w-full bg-transparent border-b border-border/80 focus:border-foreground py-3 text-[length:var(--text-body)] font-sans outline-none transition-colors resize-none"
              />
            </div>

            {form.failed && (
              <p className="text-[length:var(--text-label)] font-mono text-destructive">
                {form.error || "Transmission failed. Please try again."}
              </p>
            )}

            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={form.sending}
                className="btn-primary min-h-[3.25rem] px-8 tracking-[var(--label-tracking)] uppercase text-[length:var(--text-label)] cursor-pointer disabled:opacity-50"
              >
                <span className="btn-label">
                  {form.sending ? "Transmitting..." : "Send correspondence"}
                </span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
