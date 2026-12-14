import { useId } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

type Logo = { imageSrc: string; imageAlt?: string };
type FieldKey = "name" | "role" | "phone" | "email" | "company" | "topic";
type ContactData = Record<FieldKey, string>;

type ContactDarkFormCardTerminalProps = {
  label?: string;
  title: string;
  description?: string;
  itemsTitle?: string;
  items?: string[];
  note?: string;
  logosTitle?: string;
  logos?: Logo[];
  topics?: string[];
  labels?: Partial<Record<FieldKey, string>>;
  placeholders?: Partial<Record<FieldKey, string>>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  ariaLabel?: string;
  className?: string;
};

const defaultLabels: Record<FieldKey, string> = {
  name: "Full name",
  role: "Role or position",
  phone: "Phone number",
  email: "Email",
  company: "Company name",
  topic: "How can we help?",
};

const defaultHints: Record<FieldKey, string> = {
  name: "Your name",
  role: "Your role",
  phone: "Your phone number",
  email: "you@email.com",
  company: "Your company",
  topic: "Tell us what you need",
};

export default function ContactDarkFormCardTerminal({
  label,
  title,
  description,
  itemsTitle,
  items = [],
  note,
  logosTitle,
  logos = [],
  topics = [],
  labels = {},
  placeholders = {},
  submitText = "Submit",
  successText = "Thank you, your inquiry has been received.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  onSubmit,
  ariaLabel,
  className,
}: ContactDarkFormCardTerminalProps) {
  const uid = useId();
  const form = useSiteForm((fields) => {
    const read = (key: FieldKey) => fields[key] ?? "";
    onSubmit?.({
      name: read("name"),
      role: read("role"),
      phone: read("phone"),
      email: read("email"),
      company: read("company"),
      topic: read("topic"),
    });
  });

  const text = { ...defaultLabels, ...labels };
  const hint = { ...defaultHints, ...placeholders };
  const hasSide = items.length > 0 || !!note || logos.length > 0;

  return (
    <section id="contact" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {label && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {label}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className={`grid grid-cols-1 gap-[clamp(1.5rem,3vw,3rem)] ${hasSide ? "lg:grid-cols-12" : ""}`}>
          {hasSide && (
            <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:col-span-5 lg:p-8">
              {itemsTitle && (
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {itemsTitle}
                </p>
              )}
              {items.length > 0 && (
                <ol className="flex flex-col border-b border-border">
                  {items.map((item, index) => (
                    <li key={index} className="flex items-baseline gap-4 border-t border-border py-3.5">
                      <span aria-hidden="true" className="font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${String(index + 1).padStart(2, "0")} ]`}</span>
                      <span className="text-[length:var(--text-body)] font-light">{item}</span>
                    </li>
                  ))}
                </ol>
              )}
              {note && (
                <div className="mt-auto flex items-center gap-3 pt-4">
                  <div aria-hidden="true" className="size-2 rounded-full bg-accent" />
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{note}</p>
                </div>
              )}
              {logos.length > 0 && (
                <div className="flex flex-col gap-4 border-t border-border pt-6">
                  {logosTitle && <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{logosTitle}</p>}
                  <div className="flex flex-wrap gap-4">
                    {logos.map((logo, i) => (
                      <Media key={i} src={logo.imageSrc} alt={logo.imageAlt ?? ""} className="h-6 w-auto object-contain grayscale opacity-70" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className={`border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8 ${hasSide ? "lg:col-span-7" : "max-w-[42rem] mx-auto w-full"}`}>
            <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
              {form.honeypot}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {(["name", "role", "phone", "email"] as const).map((key) => (
                  <div key={key} className="flex flex-col gap-2">
                    <label htmlFor={`${uid}-${key}`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {key === "name" || key === "email" ? `${text[key]} *` : text[key]}
                    </label>
                    <input
                      id={`${uid}-${key}`}
                      name={key}
                      type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
                      required={key === "name" || key === "email"}
                      placeholder={hint[key]}
                      disabled={form.sent}
                      className="h-12 border-b border-border bg-transparent px-0 text-[length:var(--text-body)] placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none disabled:opacity-50"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-company`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {text.company}
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  placeholder={hint.company}
                  disabled={form.sent}
                  className="h-12 border-b border-border bg-transparent px-0 text-[length:var(--text-body)] placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none disabled:opacity-50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-topic`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {`${text.topic} *`}
                </label>
                {topics.length > 0 ? (
                  <select
                    id={`${uid}-topic`}
                    name="topic"
                    required
                    defaultValue=""
                    disabled={form.sent}
                    className="h-12 border-b border-border bg-transparent px-0 text-[length:var(--text-body)] text-foreground focus:border-foreground focus:outline-none disabled:opacity-50 [&>option]:bg-background [&>option]:text-foreground"
                  >
                    <option value="" disabled>
                      {hint.topic}
                    </option>
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                ) : (
                  <textarea
                    id={`${uid}-topic`}
                    name="topic"
                    required
                    rows={3}
                    placeholder={hint.topic}
                    disabled={form.sent}
                    className="border-b border-border bg-transparent py-2 text-[length:var(--text-body)] placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none disabled:opacity-50"
                  />
                )}
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  className="btn-primary w-full justify-center"
                >
                  <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </button>
                {form.sent && (
                  <p role="status" className="text-center font-mono text-[length:var(--text-small)] text-accent">
                    {successText}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
