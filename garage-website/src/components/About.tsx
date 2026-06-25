"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Award, Users, ThumbsUp } from "lucide-react";

const TRUST_POINTS = [
  "Certyfikowani mechanicy z wieloletnim doświadczeniem",
  "Tylko oryginalne lub równoważne części zamienne",
  "Gwarancja na wszystkie wykonane usługi",
  "Transparentna wycena — bez ukrytych kosztów",
  "Szybkie terminy i terminowa realizacja",
  "Bezpłatna diagnostyka komputerowa przy naprawie",
];

const BADGES = [
  { icon: <Award size={22} className="text-[var(--accent)]" />, label: "15+ lat\ndoświadczenia" },
  { icon: <Users size={22} className="text-[var(--accent)]" />, label: "2000+\nklientów" },
  { icon: <ThumbsUp size={22} className="text-[var(--accent)]" />, label: "4.9★\nna Google" },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="o-nas" className="py-20 sm:py-28 bg-[var(--bg)] px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Image / Visual */}
          <div className={`${inView ? "animate-scale-in" : "opacity-0"} relative`}>
            <div className="relative bg-gradient-to-br from-[var(--surface-alt)] to-[var(--border)] rounded-3xl overflow-hidden aspect-square max-w-sm mx-auto lg:mx-0 flex items-center justify-center shadow-lg border border-[var(--border)]">
              <span className="text-[9rem] select-none">👨‍🔧</span>

              {/* Badges overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/90 to-transparent p-5">
                <div className="flex gap-3 justify-center">
                  {BADGES.map((b) => (
                    <div key={b.label} className="bg-white rounded-xl shadow-sm border border-[var(--border)] p-3 flex flex-col items-center gap-1.5 flex-1">
                      {b.icon}
                      <span className="text-[10px] font-bold text-[var(--text-primary)] text-center whitespace-pre-line leading-tight">
                        {b.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -top-4 -right-4 hidden sm:block bg-white rounded-2xl shadow-md border border-[var(--border)] p-4 max-w-[160px]">
              <p className="text-xs text-[var(--text-muted)] mb-1">Nasz warsztat od</p>
              <p className="text-2xl font-black text-[var(--accent)]">2008</p>
              <p className="text-xs text-[var(--text-secondary)]">Zaufało nam tysiące kierowców</p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className={`${inView ? "animate-fade-up" : "opacity-0"} mb-4`}>
              <span className="section-pill">O nas</span>
            </div>

            <h2 className={`${inView ? "animate-fade-up delay-100" : "opacity-0"} text-3xl sm:text-4xl font-black text-[var(--text-primary)] leading-tight mb-5`}>
              Pasja do motoryzacji,<br />
              <span className="gradient-text">rzetelność na co dzień</span>
            </h2>

            <p className={`${inView ? "animate-fade-up delay-200" : "opacity-0"} text-[var(--text-secondary)] text-base leading-relaxed mb-6`}>
              Jarosław to mechanik z powołania. Od ponad 15 lat naprawia samochody wszystkich marek — od małych aut miejskich po duże dostawczaki. Każde zlecenie traktuje osobiście, bo wie, że sprawny samochód to podstawa Twojego dnia.
            </p>

            <p className={`${inView ? "animate-fade-up delay-200" : "opacity-0"} text-[var(--text-secondary)] text-base leading-relaxed mb-8`}>
              Stawiamy na transparentność: zawsze wyceniamy naprawę przed jej wykonaniem i informujemy o każdej dodatkowej usterce. Zero niespodzianek na fakturze.
            </p>

            <ul className={`${inView ? "animate-fade-up delay-300" : "opacity-0"} space-y-3`}>
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                  <CheckCircle size={18} className="text-[var(--accent)] flex-shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
