import type { Metadata } from "next";
import { Inter, Old_Standard_TT } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CookieConsent from "@/components/CookieConsent";
import WelcomeBanner from "@/components/WelcomeBanner";
import { siteConfig, socials } from "@/content/site";
import { THEME_KEY } from "@/lib/theme";

// Both families are downloaded at build time and served from /_next/static,
// so visitors make no request to Google Fonts.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const oldStandard = Old_Standard_TT({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-old-standard",
});

// Applied before first paint so there is no light flash for dark-mode visitors.
// Stored choice wins; otherwise follow the system preference.
const themeScript = `(function(){try{var d=document.documentElement,s=null;try{s=localStorage.getItem(${JSON.stringify(
  THEME_KEY
)})}catch(e){}var m=s==="dark"||s==="light"?s:(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.dataset.mode=m;d.style.colorScheme=m}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.title}, Senior Advocate of Nigeria · Chartered Arbitrator`,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  keywords: [
    "Joe-Kyari Gadzama",
    "SAN",
    "Senior Advocate of Nigeria",
    "Chartered Arbitrator",
    "ADR",
    "Alternative Dispute Resolution",
    "JICAM",
    "J-K Gadzama LLP",
    "Arbitration Nigeria",
    "Nigerian Lawyer",
  ],
  authors: [{ name: siteConfig.title }],
  creator: siteConfig.builtBy,
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.url,
    siteName: siteConfig.title,
    title: `${siteConfig.title}, Senior Advocate of Nigeria`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@J_KGadzama",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data for Chief Gadzama
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Joe-Kyari Gadzama",
    honorificPrefix: "Chief",
    honorificSuffix: "OFR, SAN",
    jobTitle: "Senior Advocate of Nigeria · Chartered Arbitrator",
    description: siteConfig.description,
    url: siteConfig.url,
    affiliation: [
      {
        "@type": "Organization",
        name: "J-K Gadzama LLP",
        url: "https://www.j-kgadzamallp.com",
      },
      {
        "@type": "Organization",
        name: "Janada International Centre for Arbitration and Mediation (JICAM)",
        url: "https://jicam.org",
      },
      {
        "@type": "EducationalOrganization",
        name: "Newgate University, Minna",
        url: "https://www.newgateuniversityminna.edu.ng",
      },
    ],
    sameAs: socials.filter((s) => !s.pending).map((s) => s.url),
    knowsAbout: [
      "Arbitration",
      "Alternative Dispute Resolution",
      "Litigation",
      "Corporate Law",
      "Election Petitions",
      "International Law",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${oldStandard.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="color-scheme" content="light dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main id="main" className="flex-1 pt-[80px]">{children}</main>
        <Footer />
        <BackToTop />
        <WelcomeBanner />
        <CookieConsent />
      </body>
    </html>
  );
}
