import { useState } from "react";
import { useSiteForm } from "@/components/kit/submitForm";

export default function InquiryPage() {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const form = useSiteForm(() => setSubmitted(true));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    form.onSubmit(e);
    // Ensure success state feedback
    setSubmitted(true);
  };

  return (
    <div className="pt-[calc(var(--section-space)+2rem)] pb-[var(--section-space)] px-[var(--gutter)]">
      <div className="w-[var(--container)] mx-auto max-w-2xl">
        <div className="mb-10 text-center sm:text-left">
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
            Confidential Inquiry
          </p>
          <h1 className="text-[length:var(--text-h1)] font-normal leading-[1.05] tracking-[-0.035em] mb-4">
            Private correspondence.
          </h1>
          <p className="text-[length:var(--text-body-lg)] text-muted-foreground">
            Commissions and creative collaborations.
          </p>
        </div>

        {submitted || form.sent ? (
          <div className="rounded-[var(--radius-card)] bg-deep/5 border border-border p-8 text-center sm:p-12">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent mb-3">
              Received
            </p>
            <h2 className="text-[length:var(--text-h2)] font-normal leading-tight mb-4">
              Your correspondence has been received.
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground max-w-md mx-auto">
              All inquiries are held in strict confidence and reviewed directly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {form.honeypot}

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Email address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder=""
                className="w-full rounded-[var(--radius-button)] border border-border bg-deep/5 px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Details of your inquiry..."
                className="w-full rounded-[var(--radius-button)] border border-border bg-deep/5 px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={form.sending}
                className="btn-primary min-h-[3rem] px-8 tracking-[0.125rem]"
              >
                <span className="btn-label">
                  {form.sending ? "Sending..." : "Send correspondence"}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
