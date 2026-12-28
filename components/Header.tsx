"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { club, navigation } from "@/data/site";
import { LogoLink } from "./LogoLink";
import { CallLink } from "./Actions";

export function Header() {
  const pathname = usePathname();
  return <NavigationBar key={pathname} pathname={pathname} />;
}

function NavigationBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", keydown);
    window.addEventListener("hashchange", close);
    window.addEventListener("popstate", close);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  const links = navigation.map(([id, name]) => (
    <a key={id} href={`${pathname === "/" ? "" : "/"}#${id}`} onClick={close}>
      {name}<ChevronRight className="md:hidden" size={18} aria-hidden />
    </a>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white"
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <div className="wrap flex h-[var(--bar)] items-center justify-between">
        <LogoLink onClick={close} />
        <nav className="desktop-nav hidden md:flex" aria-label="Ana menü">{links}</nav>
        <div className="hidden items-center gap-6 md:flex">
          <a className="hidden font-semibold lg:block" href={club.tel}>{club.phone}</a>
          <CallLink className="compact" />
        </div>
        <button type="button" ref={toggle} className="menu-toggle rounded-md border border-white/15 p-2.5 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 md:hidden" aria-expanded={open}
          aria-controls={open ? "mobile-nav" : undefined} aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-overlay bg-[#0B0F16]/85 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}>
            <motion.nav id="mobile-nav" aria-label="Mobil menü" onClick={event => event.stopPropagation()}
              initial={{ y: -12 }} animate={{ y: 0 }} exit={{ y: -12 }}
              className="max-h-[calc(100dvh-var(--bar))] overflow-y-auto overscroll-contain">
              <div className="wrap">
                {links}
                <div className="py-4"><CallLink className="w-full" onClick={close} /></div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-red-club"
        style={{ scaleX: progress }} />
    </header>
  );
}
