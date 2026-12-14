"use client";

import { useRef, useState } from "react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarGlassPlateProps = {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  menuText?: string;
  closeText?: string;
  className?: string;
};

export default function NavbarGlassPlate({
  brand,
  logoSrc,
  navItems = [],
  primaryButton,
  secondaryButton,
  menuText = "Menu",
  closeText = "Close",
  className,
}: NavbarGlassPlateProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <header className={`fixed left-1/2 top-3.5 z-50 w-[min(48rem,100%-2*var(--gutter))] -translate-x-1/2 ${className ?? ""}`}>
      <div ref={panelRef} className="relative border border-border bg-[color-mix(in_srgb,var(--background)_82%,transparent)] text-foreground backdrop-blur-[14px]">
        <div className="flex h-[2.875rem] items-center justify-between gap-4 py-[7px] pl-4 pr-[7px]">
          <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium tracking-tight">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.4rem] w-auto max-w-[8rem] object-contain" />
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
                <span className="whitespace-nowrap">{brand}</span>
              </>
            )}
          </a>

          {navItems.length > 0 && (
            <nav aria-label="Main" className="hidden items-center gap-6 min-[800px]:flex">
              {navItems.map((item) => (
                <a
                  key={item.href + item.name}
                  href={item.href}
                  className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          )}

          <div className="flex h-full items-center gap-1.5">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary hidden h-full min-h-0 gap-2 px-3.5 text-[length:var(--text-small)] sm:flex">
                <p>{primaryButton.text}</p>
                <p aria-hidden="true">·</p>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary hidden h-full min-h-0 gap-2 px-3.5 text-[length:var(--text-small)] lg:flex">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
            <button
              type="button"
              aria-label={open ? closeText : menuText}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex aspect-square h-full items-center justify-center shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_40%,transparent)] min-[800px]:hidden"
            >
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>

        <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] min-[800px]:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!open}>
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="flex flex-col border-t border-border px-4 pb-4 pt-2">
              {navItems.map((item) => (
                <a
                  key={item.href + item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 text-[length:var(--text-body-lg)] font-light tracking-[-0.02em]"
                >
                  {item.name}
                </a>
              ))}
              {primaryButton && (
                <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full justify-center">
                  <p className="btn-label">{primaryButton.text}</p>
                </a>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
