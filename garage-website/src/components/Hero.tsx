"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Star, ChevronDown, Wrench, Shield, Clock } from "lucide-react";

const STATS = [
  { value: "15+", label: "lat doświadczenia" },
  { value: "2000+", label: "zadowolonych klientów" },
  { value: "4.9", label: "ocena Google", icon: <Star size={12} className="text-yellow-500 fill-yellow-400" /> },
];

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 pt-[72px]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f8f7f4] via-[#f5f3ee] to-[#ede9e0]" />
        {/* Decorative blobs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[var(--accent)] opacity-[0.05] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-24 w-80 h-80 bg-orange-400 opacity-[0.06] rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(circle, #1a1a1a 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <div className={`${visible ? "animate-fade-up" : "opacity-0"} mb-6`}>
              <span className="section-pill">
                <MapPin size={12} />
                Twój lokalny mechanik
              </span>
            </div>

            {/* Headline */}
            <h1 className={`${visible ? "animate-fade-up delay-100" : "opacity-0"} text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-[var(--text-primary)] mb-6`}>
              Twoje auto<br />
              w{" "}
              <span className="gradient-text">dobrych rękach</span>
            </h1>

            {/* Subheadline */}
            <p className={`${visible ? "animate-fade-up delay-200" : "opacity-0"} text-[var(--text-secondary)] text-lg sm:text-xl leading-relaxed mb-8 max-w-lg`}>
              Profesjonalny warsztat samochodowy — naprawy silnika, klimatyzacja, geometria, wymiana opon. Szybko, rzetelnie i w rozsądnej cenie.
            </p>

            {/* CTA buttons */}
            <div className={`${visible ? "animate-fade-up delay-300" : "opacity-0"} flex flex-wrap gap-3 mb-12`}>
              <a href="tel:+48123456789" className="btn-primary relative">
                <span className="pulse-ring" />
                <Phone size={18} />
                Zadzwoń teraz
              </a>
              <a href="#uslugi" className="btn-ghost">
                Nasze usługi
                <ChevronDown size={16} />
              </a>
            </div>

            {/* Stats */}
            <div className={`${visible ? "animate-fade-up delay-400" : "opacity-0"} flex flex-wrap gap-6`}>
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="flex items-center gap-1 text-2xl font-black text-[var(--text-primary)]">
                    {s.icon}{s.value}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] font-medium">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual card */}
          <div className={`${visible ? "animate-scale-in delay-300" : "opacity-0"} relative`}>
            {/* Main card */}
            <div className="relative bg-white rounded-3xl shadow-xl border border-[var(--border)] overflow-hidden">
              {/* Mock car illustration placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
                <div className="text-8xl select-none">🔧</div>
                {/* Status badge overlay */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-xl px-3 py-2 shadow-md flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-semibold text-[var(--text-primary)]">Warsztat otwarty</span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-5 grid grid-cols-3 gap-3">
                {[
                  { icon: <Wrench size={18} className="text-[var(--accent)]" />, label: "Naprawa" },
                  { icon: <Shield size={18} className="text-[var(--accent)]" />, label: "Gwarancja" },
                  { icon: <Clock size={18} className="text-[var(--accent)]" />, label: "Ekspresowo" },
                ].map((item) => (
                  <div key={item.label} className="bg-[var(--surface-alt)] rounded-xl p-3 flex flex-col items-center gap-1.5 text-center">
                    {item.icon}
                    <span className="text-xs font-semibold text-[var(--text-primary)]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating review card */}
            <div className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-lg border border-[var(--border)] p-3 flex items-center gap-3 max-w-[200px]">
              <div className="w-9 h-9 rounded-full bg-[var(--accent)] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                MK
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className="text-yellow-500 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-tight">
                  &quot;Szybko i solidnie. Polecam!&quot;
                </p>
              </div>
            </div>

            {/* Floating phone badge */}
            <div className="absolute -top-3 -right-3 bg-[var(--accent)] rounded-2xl shadow-lg p-3 text-white">
              <Phone size={20} />
            </div>
          </div>

        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#uslugi"
        className={`${visible ? "animate-fade-in delay-600" : "opacity-0"} absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors`}
        aria-label="Przewiń niżej"
      >
        <span className="text-xs font-medium">Przewiń niżej</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
