import { Inter, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import "./portfolio-theme.css";
import TrackVisit from "@/components/TrackVisit";
import { Analytics } from "@vercel/analytics/next";
import PageTransition from "@/components/PageTransition";
import CursorSpotlight from "@/components/CursorSpotlight";
import ThemeToggle from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument-serif", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-ibm-plex-mono", display: "swap" });

const BASE = "https://abdulwahab-portfolio-aw.vercel.app";

export const viewport = {
  themeColor: "#ff6b1a",
};

export const metadata = {
  metadataBase: new URL(BASE),

  title: {
    default: "Abdul Wahab — Student & Digital Creator",
    template: "%s",
  },
  description:
    "Abdul Wahab is a student and independent digital creator from Pakistan, learning through web development and real digital projects.",
  keywords: ["Abdul Wahab", "Student Developer", "Digital Creator", "Web Development", "Pakistan", "CDAO–2027", "Digital Projects"],
  authors: [{ name: "Abdul Wahab", url: BASE }],
  creator: "Abdul Wahab",
  publisher: "Abdul Wahab",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE,
    siteName: "Abdul Wahab — Student & Digital Creator",
    title: "Abdul Wahab — Student & Digital Creator",
    description: "Abdul Wahab is a student and independent digital creator from Pakistan, learning through web development and real digital projects.",
    images: [{
      url: "/portfolio-cover.svg",
      width: 1200,
      height: 630,
      alt: "Abdul Wahab — Student & Digital Creator",
    }],
  },

  twitter: {
    card: "summary_large_image",
    title: "Abdul Wahab — Student & Digital Creator",
    description: "Abdul Wahab is a student and independent digital creator from Pakistan, learning through web development and real digital projects.",
    images: ["/portfolio-cover.svg"],
    creator: "@abdulwahab",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/aw-avatar.svg", type: "image/svg+xml" },
    ],
    apple: "/aw-avatar.svg",
    shortcut: "/aw-avatar.svg",
  },

  manifest: "/manifest.json",

  alternates: { canonical: BASE },

  category: "portfolio",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE}/#person`,
      "name": "Abdul Wahab",
      "url": BASE,
      "jobTitle": "Student and Independent Digital Creator",
      "description": "A student and independent digital creator from Pakistan who learns by building websites and digital projects.",
      "email": "mailto:abdulwahabbusiness211@gmail.com",
      "knowsAbout": ["HTML", "CSS", "JavaScript", "React", "Next.js", "Python", "Web Development", "Digital Design", "AI-assisted Automation"]
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      "url": BASE,
      "name": "Abdul Wahab — Student & Digital Creator",
      "publisher": { "@id": `${BASE}/#person` },
      "inLanguage": "en"
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${mono.variable}`}>
      <head>
        {/* ── Resource hints ── */}
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://ip-api.com" />

        {/* ── Structured Data for Google + AI bots ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* ── LLMs.txt discovery (AI chatbot standard) ── */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable site info" />

        {/* ── Custom Search/Keywords XML index for AEO ── */}
        <link rel="search" type="application/xml" href="/searchwords.xml" title="Search Keywords" />

        {/* ── Google Search Console verification ── */}
        {process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION && (
          <meta name="google-site-verification" content={process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION} />
        )}

        {/* ── Bing Webmaster Tools verification ── */}
        {process.env.NEXT_PUBLIC_BING_VERIFICATION && (
          <meta name="msvalidate.01" content={process.env.NEXT_PUBLIC_BING_VERIFICATION} />
        )}
      </head>
      <body>
        <PageTransition />
        <CursorSpotlight />
        <ThemeToggle />
        <TrackVisit />
        <div className="bottom-blur" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

