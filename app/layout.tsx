import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE } from "@/lib/data";
import { IconSprite } from "@/components/Icon";
import { BookingProvider } from "@/components/BookingContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  // TODO: replace with the live domain once confirmed (brief §13)
  metadataBase: new URL("https://www.amartyahospital.com"),
  title: {
    default: `${SITE.name}, Kankarbagh, Patna | ${SITE.promise}`,
    template: `%s | Amartya Hospital, Patna`,
  },
  description:
    "Amartya Multi Super Speciality Hospital – a 150-bed hospital on Kankarbagh Main Road, Patna. Gastroenterology & Hepatology, Cardiology, Hemato-Oncology & BMT, Neurology, Critical Care and more. 24×7 emergency: +91 94304 00007.",
  openGraph: {
    title: "Amartya Multi Super Speciality Hospital, Patna",
    description: "Multi super speciality care, close to home. One roof. Round the clock.",
    images: ["/assets/amartya-logo.png"],
    locale: "en_IN",
    type: "website",
  },
  appleWebApp: { capable: true, title: "Amartya", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#5D1932",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  name: SITE.name,
  parentOrganization: { "@type": "Organization", name: SITE.legal },
  slogan: SITE.promise,
  telephone: ["+91-9430400007", "+91-9430400077"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "616A, Daudbigha, Kankarbagh Main Road, Kumhrar",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800026",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: SITE.mapsUrl,
  medicalSpecialty: ["Gastroenterologic", "Cardiovascular", "Hematologic", "Oncologic", "Neurologic", "Anesthesia", "Surgical", "Musculoskeletal", "Renal"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <IconSprite />
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="scroll-progress" aria-hidden="true"><span /></div>
        <BookingProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </BookingProvider>
      </body>
    </html>
  );
}
