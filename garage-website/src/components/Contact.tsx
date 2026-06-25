"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

const HOURS = [
  { days: "Poniedziałek – Piątek", hours: "08:00 – 18:00" },
  { days: "Sobota", hours: "08:00 – 14:00" },
  { days: "Niedziela", hours: "Nieczynne" },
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

export default function Contact() {
  const { ref, inView } = useInView();

  const today = new Date().getDay(); // 0 = Sun, 6 = Sat
  const isOpen = today >= 1 && today <= 5
    ? true
    : today === 6
    ? true
    : false;

  const currentHours = today >= 1 && today <= 5
    ? "08:00 – 18:00"
    : today === 6
    ? "08:00 – 14:00"
    : "Nieczynne dzisiaj";

  return (
    <section id="kontakt" className="py-20 sm:py-28 bg-[var(--bg)] px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`text-center mb-14 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <span className="section-pill mb-4 inline-flex">Kontakt</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] leading-tight mt-4 mb-4">
            Umów wizytę<br />
            <span className="gradient-text">już dziś</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
            Zadzwoń lub napisz — odpowiadamy szybko. Bez czekania, bez kolejek.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Phone CTA — large */}
          <div className={`lg:col-span-2 bg-[var(--accent)] rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-8 ${inView ? "animate-scale-in delay-100" : "opacity-0"}`}>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-5">
                <Phone size={24} className="text-white" />
              </div>
              <h3 className="text-white text-2xl sm:text-3xl font-black mb-3">Zadzwoń i umów termin</h3>
              <p className="text-white/80 text-base leading-relaxed">
                Najszybszy sposób na ustalenie terminu. Opisz usterkę, a Jarosław powie Ci, kiedy możemy Cię przyjąć.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+48123456789"
                className="flex items-center justify-center gap-3 bg-white text-[var(--accent)] font-bold text-lg py-4 px-6 rounded-2xl hover:bg-white/90 transition-colors shadow-lg"
                aria-label="Zadzwoń"
              >
                <span className="relative pulse-ring">
                  <Phone size={20} />
                </span>
                +48 123 456 789
              </a>
              <a
                href="https://wa.me/48123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold py-4 px-6 rounded-2xl transition-colors"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>

            {/* Open status */}
            <div className="flex items-center gap-3 bg-white/10 rounded-2xl px-4 py-3 w-fit">
              <div className={`w-2.5 h-2.5 rounded-full ${isOpen ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
              <span className="text-white/90 text-sm font-medium">
                {isOpen ? `Dzisiaj czynne: ${currentHours}` : "Dzisiaj nieczynni"}
              </span>
            </div>
          </div>

          {/* Info panel */}
          <div className={`flex flex-col gap-4 ${inView ? "animate-fade-up delay-200" : "opacity-0"}`}>

            {/* Address */}
            <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border)] p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[rgba(200,16,46,0.08)] flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="font-semibold text-[var(--text-primary)] text-sm mb-1">Adres warsztatu</p>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  ul. Przykładowa 1<br />
                  00-000 Miasto
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[var(--accent)] font-medium hover:underline mt-1 inline-block"
                >
                  Otwórz w mapach →
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border)] p-5 flex gap-4 flex-1">
              <div className="w-10 h-10 rounded-xl bg-[rgba(200,16,46,0.08)] flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-[var(--accent)]" />
              </div>
              <div className="w-full">
                <p className="font-semibold text-[var(--text-primary)] text-sm mb-3">Godziny otwarcia</p>
                <ul className="space-y-2">
                  {HOURS.map((h) => (
                    <li key={h.days} className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">{h.days}</span>
                      <span className={`font-semibold ${h.hours === "Nieczynne" ? "text-[var(--text-muted)]" : "text-[var(--text-primary)]"}`}>
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Google Maps embed placeholder */}
        <div className={`mt-6 rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)] h-64 flex items-center justify-center ${inView ? "animate-fade-up delay-400" : "opacity-0"}`}>
          <div className="text-center text-[var(--text-muted)]">
            <MapPin size={32} className="mx-auto mb-2 opacity-40" />
            <p className="text-sm font-medium">Mapa Google zostanie dodana po podaniu adresu</p>
            <p className="text-xs mt-1 opacity-60">ul. Przykładowa 1, 00-000 Miasto</p>
          </div>
        </div>

      </div>
    </section>
  );
}
