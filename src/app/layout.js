import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import TrackVisit from "@/components/TrackVisit";
import { Analytics } from "@vercel/analytics/next";
import NewsletterPopup from "@/components/NewsletterPopup";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap"
});

const BASE = "https://abdul-wahab-cinematic-portfolio-abdulwahabbusiness211-3898.vercel.app";

export const viewport = {
  themeColor: "#ff6b1a",
};

export const metadata = {
  metadataBase: new URL(BASE),

  title: {
    default: "Abdul Wahab — Student & Digital Creator",
    template: "%s — Abdul Wahab",
  },
  description:
    "Abdul Wahab is a student and independent digital creator from Pakistan, learning through web development and real digital projects.",
  keywords: [
    "Next.js Developer", "Creative Web Developer", "Shopify Expert", 
    "Video Editor", "Graphic Designer", "UI/UX Designer", 
    "Cinematic Portfolio", "GSAP Animation", "React Developer",
    "Modern Web Design", "Portfolio Template", "Freelance Developer Pakistan"
  ],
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
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Abdul Wahab — Student & Digital Creator",
    }],
  },

  twitter: {
    card: "summary_large_image",
    title: "Abdul Wahab — Student & Digital Creator",
    description: "Abdul Wahab is a student and independent digital creator from Pakistan, learning through web development and real digital projects.",
    images: ["/og-image.png"],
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
      { url: "/photo/favicon.png", type: "image/png" },
    ],
    apple: "/photo/favicon.png",
    shortcut: "/photo/favicon.png",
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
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
        <TrackVisit />
        <div className="bottom-blur" aria-hidden="true" />
        {children}
        <Analytics />
        <NewsletterPopup />
      </body>
    </html>
  );
}

