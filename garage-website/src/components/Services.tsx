"use client";

import { useEffect, useRef, useState } from "react";
import {
  Wrench, Wind, Gauge, Disc, Zap, Settings, RotateCcw, Fuel,
} from "lucide-react";

const SERVICES = [
  {
    icon: <Wrench size={24} />,
    title: "Naprawa silnika",
    desc: "Diagnostyka komputerowa, wymiana rozrządu, uszczelki głowicy i pełna regeneracja silnika.",
    badge: "Popularny",
  },
  {
    icon: <Wind size={24} />,
    title: "Klimatyzacja",
    desc: "Serwis, uzupełnianie czynnika, odgrzybianie i naprawa układów klimatyzacji.",
    badge: null,
  },
  {
    icon: <Gauge size={24} />,
    title: "Geometria kół",
    desc: "Precyzyjna regulacja zbieżności i kąta skrętu dla bezpiecznej jazdy i równomiernego zużycia opon.",
    badge: null,
  },
  {
    icon: <Disc size={24} />,
    title: "Hamulce",
    desc: "Wymiana klocków, tarcz i bębów. Odpowietrzanie układu hydraulicznego.",
    badge: null,
  },
  {
    icon: <Zap size={24} />,
    title: "Elektryka / Elektronika",
    desc: "Diagnostyka błędów OBD, naprawa instalacji elektrycznej, akumulatory.",
    badge: null,
  },
  {
    icon: <Settings size={24} />,
    title: "Przeglądy rejestracyjne",
    desc: "Kompleksowy przegląd techniczny przed rejestracją lub badaniem diagnostycznym.",
    badge: "Szybko",
  },
  {
    icon: <RotateCcw size={24} />,
    title: "Wymiana opon",
    desc: "Sezonowe przełożenie, wyważanie i sprawdzenie stanu bieżnika i ciśnienia.",
    badge: null,
  },
  {
    icon: <Fuel size={24} />,
    title: "Układ paliwowy",
    desc: "Czyszczenie wtryskiwaczy, wymiana filtra paliwa i naprawa pomp paliwa.",
    badge: null,
  },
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

export default function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="uslugi" className="py-20 sm:py-28 bg-[var(--surface)] px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`text-center mb-14 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <span className="section-pill mb-4 inline-flex">Nasze usługi</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] leading-tight mt-4 mb-4">
            Wszystko pod jednym dachem
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            Kompleksowy serwis samochodowy — od drobnych napraw po pełną regenerację. Pracujemy na markowych częściach z gwarancją.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              className={`card-lift relative bg-[var(--bg)] border border-[var(--border)] rounded-2xl p-5 flex flex-col gap-3
                ${inView ? `animate-fade-up delay-${Math.min((i + 1) * 100, 600)}` : "opacity-0"}`}
            >
              {svc.badge && (
                <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider bg-[var(--accent)] text-white px-2 py-0.5 rounded-full">
                  {svc.badge}
                </span>
              )}
              <div className="w-11 h-11 rounded-xl bg-[rgba(200,16,46,0.08)] text-[var(--accent)] flex items-center justify-center flex-shrink-0">
                {svc.icon}
              </div>
              <div>
                <h3 className="font-bold text-[var(--text-primary)] mb-1">{svc.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
