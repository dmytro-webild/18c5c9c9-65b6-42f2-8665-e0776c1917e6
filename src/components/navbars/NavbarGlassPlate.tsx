"use client";

import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarGlassPlateProps = {
  brand?: string;
  logoSrc?: string;
  navItems: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  menuText?: string;
  closeText?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const isExternal = (href: string) => href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#");

const NavLink = ({ href, className, children, onClick }: { href: string; className?: string; children: React.ReactNode; onClick?: () => void }) => {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
};

const NavbarGlassPlate = ({ brand, navItems, menuText = "Menu", closeText = "Close" }: NavbarGlassPlateProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EXPO_OUT, delay: 0.2 }}
        className="fixed top-[1.5625rem] left-[var(--gutter)] right-[var(--gutter)] z-50 flex items-center justify-between lg:top-[2.875rem]"
      >
        {brand && (
          <NavLink
            href="/"
            className={`font-mono text-[length:var(--text-small)] font-semibold uppercase tracking-[var(--label-tracking)] transition-colors duration-300 ${
              isHome
                ? "text-white/85 hover:text-white"
                : "text-foreground/80 hover:text-foreground"
            }`}
          >
            {brand}
          </NavLink>
        )}

        {navItems.length > 0 && (
          <ul className="hidden min-w-0 shrink items-center gap-[clamp(1.25rem,2vw,2.25rem)] md:flex">
            {navItems.map((item, i) => (
              <li key={`${i}-${item.href}`}>
                <NavLink
                  href={item.href}
                  className={`whitespace-nowrap font-mono text-[length:var(--text-small)] font-medium uppercase tracking-[var(--label-tracking)] transition-colors duration-300 ${
                    isHome
                      ? "text-white/85 hover:text-white"
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        <div className="flex shrink-0 items-center gap-[0.375rem] md:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? closeText : menuText}
            onClick={() => setOpen((value) => !value)}
            className={`flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full transition-colors ${
              isHome ? "text-white bg-black/20 hover:bg-black/40" : "text-foreground bg-black/5 hover:bg-black/10"
            }`}
          >
            <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "translate-y-[calc(0.15rem+0.5px)] rotate-45" : ""}`} />
            <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "-translate-y-[calc(0.15rem+0.5px)] -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/40 md:hidden backdrop-blur-xs"
          />
        )}
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: "0%" }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="fixed inset-y-0 right-0 z-[70] flex w-[min(100%,20rem)] flex-col bg-deep/95 p-[var(--gutter)] pt-[1.5625rem] text-deep-foreground backdrop-blur-xl md:hidden"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeText}
                className="flex size-[2.75rem] items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <div aria-hidden="true" className="relative size-[1.1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,8vh,4rem)] flex flex-col gap-[1.5rem]">
              {navItems.map((item, i) => (
                <motion.li
                  key={`${i}-${item.href}`}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.15 + i * 0.05 }}
                >
                  <NavLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block font-mono text-[length:var(--text-h3)] uppercase tracking-wider text-white hover:text-accent transition-colors"
                  >
                    {item.name}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarGlassPlate;
