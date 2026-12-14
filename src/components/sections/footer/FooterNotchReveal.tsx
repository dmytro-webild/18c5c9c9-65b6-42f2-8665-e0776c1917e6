type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterNotchRevealProps = {
  brand: string;
  logoSrc?: string;
  note?: string;
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  legal?: string;
  ariaLabel?: string;
  className?: string;
};

export default function FooterNotchReveal({
  brand,
  logoSrc,
  note = "",
  columns = [],
  socials = [],
  copyright = "",
  legal = "",
  ariaLabel,
  className,
}: FooterNotchRevealProps) {
  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={`relative pb-[var(--gutter)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:grid-cols-[1.6fr_repeat(auto-fit,minmax(10rem,1fr))] lg:p-8">
        <div className="col-span-2 grid content-start gap-[1.125rem] lg:col-span-1">
          <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[1.4rem] w-auto max-w-[9rem] object-contain" />
            ) : (
              <>
                <svg viewBox="0 0 18 18" aria-hidden="true" className="size-[18px]">
                  <g fill="currentColor">
                    <circle cx="9" cy="2.2" r="1.3" />
                    <circle cx="15.8" cy="9" r="1.3" />
                    <circle cx="9" cy="15.8" r="1.3" />
                    <circle cx="2.2" cy="9" r="1.3" />
                    <circle cx="9" cy="9" r="1.6" />
                  </g>
                </svg>
                <p>{brand}</p>
              </>
            )}
          </a>
          {note && <p className="max-w-[18.75rem] text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[var(--label-tracking)] text-muted-foreground">{note}</p>}
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-[1.125rem] font-mono text-[length:var(--text-label)] font-normal uppercase leading-[1.35] tracking-[var(--label-tracking)] text-foreground">{col.title}</h3>
            <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
              {col.links.map((link) => (
                <li key={link.text}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-foreground">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {socials.length > 0 && (
          <div>
            <h3 className="mb-[1.125rem] font-mono text-[length:var(--text-label)] font-normal uppercase leading-[1.35] tracking-[var(--label-tracking)] text-foreground">Social</h3>
            <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
              {socials.map((link) => (
                <li key={link.text}>
                  <a href={link.href} className="btn-link">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(copyright || legal) && (
          <div className="col-span-2 flex flex-col justify-between gap-2 border-t border-border pt-6 font-mono text-[length:var(--text-label)] text-muted-foreground sm:flex-row lg:col-span-full">
            {copyright && <p>{copyright}</p>}
            {legal && <p>{legal}</p>}
          </div>
        )}
      </div>
    </footer>
  );
}
