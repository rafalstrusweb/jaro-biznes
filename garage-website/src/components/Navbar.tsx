"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Usługi", href: "#uslugi" },
  { label: "O nas", href: "#o-nas" },
  { label: "Cennik", href: "#cennik" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" aria-label="Strona główna">
            <div className="w-9 h-9 bg-[var(--accent)] rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-sm tracking-tight">JW</span>
            </div>
            <div className="leading-tight">
              <span className="block font-bold text-[var(--text-primary)] text-sm">Warsztat</span>
              <span className="block text-[var(--accent)] font-semibold text-xs -mt-0.5">Jarosław</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Nawigacja główna">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] rounded-lg hover:bg-[rgba(200,16,46,0.05)] transition-all"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+48123456789"
              className="hidden sm:flex items-center gap-2 btn-primary text-sm !py-2.5 !px-4"
              aria-label="Zadzwoń do nas"
            >
              <Phone size={15} />
              <span>Zadzwoń</span>
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--surface-alt)] transition-colors"
              aria-label={open ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={close}
        />
        {/* Panel */}
        <nav
          className={`absolute top-0 right-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="Menu mobilne"
        >
          <div className="h-[72px] flex items-center justify-between px-5 border-b border-[var(--border)]">
            <span className="font-bold text-[var(--text-primary)]">Menu</span>
            <button onClick={close} className="p-2 rounded-lg hover:bg-[var(--surface-alt)] transition-colors" aria-label="Zamknij menu">
              <X size={20} />
            </button>
          </div>
          <div className="flex flex-col gap-1 p-4 flex-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="px-4 py-3 font-medium text-[var(--text-primary)] hover:text-[var(--accent)] hover:bg-[rgba(200,16,46,0.04)] rounded-xl transition-all"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="p-4 border-t border-[var(--border)]">
            <a
              href="tel:+48123456789"
              onClick={close}
              className="btn-primary w-full justify-center"
            >
              <Phone size={16} />
              +48 123 456 789
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
