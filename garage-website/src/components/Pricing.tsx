"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Phone } from "lucide-react";

const PLANS = [
  {
    name: "Przegląd podstawowy",
    price: "od 150 zł",
    desc: "Kontrola kluczowych układów i płynów eksploatacyjnych.",
    features: [
      "Sprawdzenie płynów eksploatacyjnych",
      "Kontrola hamulców",
      "Sprawdzenie oświetlenia",
      "Kontrola ciśnienia opon",
      "Diagnostyka OBD (odczyt błędów)",
    ],
    highlight: false,
    cta: "Umów przegląd",
  },
  {
    name: "Serwis pełny",
    price: "od 350 zł",
    desc: "Kompleksowy przegląd i wymiana filtrów + olej silnikowy.",
    features: [
      "Wszystko z przeglądu podstawowego",
      "Wymiana oleju + filtra oleju",
      "Wymiana filtra powietrza",
      "Sprawdzenie układu zawieszenia",
      "Kontrola pasków i napędów",
      "Raport stanu pojazdu",
    ],
    highlight: true,
    cta: "Wybierz serwis pełny",
  },
  {
    name: "Wycena indywidualna",
    price: "Bezpłatna wycena",
    desc: "Skomplikowane naprawy, silniki, skrzynie biegów i inne.",
    features: [
      "Bezpłatna diagnostyka",
      "Szczegółowa wycena naprawy",
      "Gwarancja na wykonane prace",
      "Oryginalne części zamienne",
      "Termin dopasowany do Ciebie",
    ],
    highlight: false,
    cta: "Zadzwoń i opisz problem",
  },
];

function useInView(threshold = 0.1) {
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

export default function Pricing() {
  const { ref, inView } = useInView();

  return (
    <section id="cennik" className="py-20 sm:py-28 bg-[var(--surface)] px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`text-center mb-14 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <span className="section-pill mb-4 inline-flex">Cennik</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] leading-tight mt-4 mb-4">
            Uczciwe ceny,<br />żadnych niespodzianek
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
            Poniżej orientacyjne ceny — dokładna wycena zawsze przed rozpoczęciem pracy. Dzwoń, jeśli chcesz wiedzieć więcej.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-3 gap-5 items-start">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`card-lift relative rounded-2xl border flex flex-col
                ${plan.highlight
                  ? "bg-[var(--accent)] border-[var(--accent)] shadow-xl text-white"
                  : "bg-[var(--bg)] border-[var(--border)] text-[var(--text-primary)]"
                }
                ${inView ? `animate-fade-up delay-${(i + 1) * 100}` : "opacity-0"}
              `}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                  Najczęściej wybierany
                </div>
              )}

              <div className="p-6 border-b border-white/10">
                <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${plan.highlight ? "text-white/70" : "text-[var(--text-muted)]"}`}>
                  {plan.name}
                </p>
                <p className={`text-2xl font-black mb-2 ${plan.highlight ? "text-white" : "text-[var(--text-primary)]"}`}>
                  {plan.price}
                </p>
                <p className={`text-sm ${plan.highlight ? "text-white/80" : "text-[var(--text-secondary)]"}`}>
                  {plan.desc}
                </p>
              </div>

              <div className="p-6 flex flex-col gap-5 flex-1">
                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle
                        size={16}
                        className={`flex-shrink-0 mt-0.5 ${plan.highlight ? "text-white/80" : "text-[var(--accent)]"}`}
                      />
                      <span className={plan.highlight ? "text-white/90" : "text-[var(--text-secondary)]"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="tel:+48123456789"
                  className={`mt-auto flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all
                    ${plan.highlight
                      ? "bg-white text-[var(--accent)] hover:bg-white/90"
                      : "btn-primary"
                    }`}
                >
                  <Phone size={14} />
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className={`text-center text-sm text-[var(--text-muted)] mt-8 ${inView ? "animate-fade-up delay-500" : "opacity-0"}`}>
          * Ceny orientacyjne. Finalna wycena po oględzinach pojazdu. Wszystkie ceny zawierają VAT.
        </p>
      </div>
    </section>
  );
}
