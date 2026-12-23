"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { nav, navCta } from "@/data/portfolio";

function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}
const getScrolled = () => window.scrollY > 80;

export default function Header() {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, () => false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#FF6B00]" />
      <nav
        aria-label="Primary"
        className={`hidden h-[76px] items-center justify-between px-[4.5%] transition-all duration-300 lg:flex ${
          scrolled ? "border-b border-[#E5E5E5] bg-white/95 shadow-sm backdrop-blur-md" : "bg-white"
        }`}
      >
        <a href="#top" aria-label="Back to top" className="flex items-center gap-3 font-montserrat text-[15px] font-black tracking-[0.08em] text-[#0A0A0A]">
          <span className="flex size-10 items-center justify-center rounded-[6px] bg-[#0A0A0A] text-[13px] text-white">JR</span>
          <span className="hidden xl:inline">JERRY R.</span>
        </a>
        <ul className="flex items-center gap-2">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex h-11 items-center px-4 font-montserrat text-[13px] font-bold text-[#0A0A0A] transition-colors hover:text-[#FF6B00]"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href={navCta.href}
              className="flex h-11 items-center justify-center rounded-[8px] bg-[#FF6B00] px-5 font-montserrat text-[12px] font-black tracking-[0.08em] text-[#0A0A0A] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {navCta.label}
            </a>
          </li>
        </ul>
      </nav>

      <div className="lg:hidden">
        <div className={`relative h-[64px] border-b border-[#E5E5E5] bg-white ${open ? "border-b-transparent" : ""}`}>
          <a href="#top" aria-label="Back to top" onClick={close} className="absolute left-5 top-3">
            <span className="flex size-10 items-center justify-center rounded-[6px] bg-[#0A0A0A] font-montserrat text-[13px] font-black text-white">
              JR
            </span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="absolute right-3 top-2 flex size-12 items-center justify-center"
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className={`h-[2px] bg-[#0A0A0A] transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-[2px] bg-[#0A0A0A] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`h-[2px] bg-[#0A0A0A] transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {open && (
          <ul id="mobile-menu" className="absolute inset-x-0 top-[64px] border-b border-[#E5E5E5] bg-white shadow-xl">
            {nav.map((item) => (
              <li key={item.href} className="h-[58px]">
                <a
                  href={item.href}
                  onClick={close}
                  className="flex h-full items-center border-t border-[#E5E5E5] px-6 font-montserrat text-[14px] font-bold text-[#0A0A0A] hover:bg-[#F3F3F3]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="h-[58px]">
              <a
                href={navCta.href}
                onClick={close}
                className="flex h-full items-center bg-[#FF6B00] px-6 font-montserrat text-[14px] font-black text-[#0A0A0A]"
              >
                {navCta.label}
              </a>
            </li>
          </ul>
        )}
      </div>
    </header>
  );
}
