import { Phone, MapPin, Mail } from "lucide-react";

const NAV = [
  { label: "Usługi", href: "#uslugi" },
  { label: "O nas", href: "#o-nas" },
  { label: "Cennik", href: "#cennik" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white/80 px-4 pt-12 pb-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[var(--accent)] rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-black text-sm">JW</span>
              </div>
              <div className="leading-tight">
                <span className="block font-bold text-white text-sm">Warsztat</span>
                <span className="block text-[var(--accent)] font-semibold text-xs -mt-0.5">Jarosław</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs">
              Profesjonalny serwis samochodowy. Szybko, rzetelnie i w dobrej cenie — od 2008 roku.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Nawigacja</h3>
            <ul className="space-y-2">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/60 hover:text-[var(--accent)] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+48123456789" className="flex items-center gap-2 text-sm text-white/60 hover:text-[var(--accent)] transition-colors">
                  <Phone size={14} />
                  +48 123 456 789
                </a>
              </li>
              <li>
                <a href="mailto:kontakt@warsztat-jaroslaw.pl" className="flex items-center gap-2 text-sm text-white/60 hover:text-[var(--accent)] transition-colors">
                  <Mail size={14} />
                  kontakt@warsztat-jaroslaw.pl
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/60">
                <MapPin size={14} className="flex-shrink-0 mt-0.5" />
                ul. Przykładowa 1, 00-000 Miasto
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Warsztat Samochodowy Jarosław. Wszelkie prawa zastrzeżone.</p>
          <p>Strona stworzona z myślą o SEO i szybkości ładowania.</p>
        </div>
      </div>
    </footer>
  );
}
