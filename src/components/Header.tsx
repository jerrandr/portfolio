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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "lg:bg-nav" : "lg:bg-transparent"
      }`}
    >
      {/* ───────── Desktop ───────── */}
      <nav
        aria-label="Primary"
        className={`hidden justify-end transition-[padding] duration-300 lg:flex ${
          scrolled ? "py-[10px] pr-[3.4%]" : "pt-[calc(var(--u)*65)] pr-[15.2%]"
        }`}
      >
        <ul className="flex items-center gap-2">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex h-[46px] w-[147px] items-center justify-center font-montserrat text-[17px] font-bold text-white transition-opacity hover:opacity-70"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="ml-[25px]">
            <a
              href={navCta.href}
              className="flex h-[46px] w-[147px] items-center justify-center rounded-[30px] border-4 border-solid border-white bg-white font-montserrat text-[15px] font-bold text-black transition-opacity hover:opacity-80"
            >
              {navCta.label}
            </a>
          </li>
        </ul>
      </nav>

      {/* ───────── Mobile ───────── */}
      <div className="lg:hidden">
        <div className={`relative h-[57px] ${open ? "border-b border-white" : ""}`}>
          <a href="#top" aria-label="Back to top" onClick={close} className="absolute left-[10.4%] top-[11px]">
            <span className="flex size-[35px] items-center justify-center border border-white font-montserrat text-[14px] font-bold text-white">
              JR
            </span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="absolute right-[7%] top-[6px] flex size-[45px] items-center justify-center"
          >
            <span aria-hidden="true" className="flex w-[24px] flex-col gap-[5px]">
              <span className={`h-[2px] bg-white transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-[2px] bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`h-[2px] bg-white transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {open && (
          <ul id="mobile-menu" className="relative">
            {nav.map((item) => (
              <li key={item.href} className="relative h-[57px]">
                <a
                  href={item.href}
                  onClick={close}
                  className="relative flex h-full items-center justify-center border-t border-white/15 bg-nav font-montserrat text-[12px] font-semibold text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="relative h-[57px]">
              <a
                href={navCta.href}
                onClick={close}
                className="relative flex h-full items-center justify-center border-t border-white/15 bg-white font-montserrat text-[12px] font-semibold text-black"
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
