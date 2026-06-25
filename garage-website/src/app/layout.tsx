import type { Metadata } from "next";
import "./globals.css";

const BUSINESS_NAME = "Warsztat Samochodowy Jarosław";
const BUSINESS_DESC =
  "Profesjonalny warsztat samochodowy w sercu miasta. Naprawy silnika, klimatyzacja, geometria, wymiana opon i pełen serwis. Szybko, rzetelnie, w dobrej cenie.";
const BUSINESS_URL = "https://warsztat-jaroslaw.pl";
const BUSINESS_PHONE = "+48 123 456 789";
const BUSINESS_ADDRESS = "ul. Przykładowa 1, 00-000 Miasto";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_URL),
  title: {
    default: `${BUSINESS_NAME} | Serwis samochodowy`,
    template: `%s | ${BUSINESS_NAME}`,
  },
  description: BUSINESS_DESC,
  keywords: [
    "warsztat samochodowy",
    "mechanik samochodowy",
    "serwis samochodowy",
    "naprawa samochodów",
    "wymiana opon",
    "klimatyzacja samochodowa",
    "geometria kół",
    "Jarosław mechanik",
  ],
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: BUSINESS_URL,
    siteName: BUSINESS_NAME,
    title: `${BUSINESS_NAME} | Serwis samochodowy`,
    description: BUSINESS_DESC,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: BUSINESS_NAME,
  description: BUSINESS_DESC,
  url: BUSINESS_URL,
  telephone: BUSINESS_PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Przykładowa 1",
    addressLocality: "Miasto",
    postalCode: "00-000",
    addressCountry: "PL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "14:00",
    },
  ],
  priceRange: "$$",
  currenciesAccepted: "PLN",
  paymentAccepted: "Cash, Credit Card",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
