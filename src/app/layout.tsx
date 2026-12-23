import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { founderSocials } from "@/lib/socials";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WAButton from "@/components/WAButton";
import CaseStudyModal from "@/components/CaseStudyModal";

const body = localFont({ src: './fonts/dm-sans-latin-wght-normal.woff2', variable: '--body', weight: '100 900' })
const display = localFont({ src: './fonts/bricolage-grotesque-latin-wght-normal.woff2', variable: '--display', weight: '200 800' })
const italic = localFont({ src: './fonts/bodoni-moda-latin-700-italic.woff2', variable: '--italic', weight: '700', style: 'italic' })



export const viewport: Viewport = {
  themeColor: "#FAFAF3",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zyvone.site"),
  alternates: {
    canonical: "https://www.zyvone.site",
  },
  title: {
    default: "ZYVONE | SaaS Development, Mobile Apps & AI Automation",
    template: "%s — ZYVONE",
  },
  description:
    "ZYVONE builds SaaS products, mobile apps and online stores for founders. Explore our projects and see how we automate sales, orders and customer support.",
  keywords: [
    "ZYVONE",
    "web development agency",
    "software development company",
    "SaaS development company",
    "SaaS MVP development",
    "AI development agency",
    "AI automation agency",
    "custom software development",
    "digital product studio",
    "software house Pakistan",
  ],
  authors: [{ name: "ZYVONE", url: "https://www.zyvone.site" }],
  creator: "ZYVONE",
  publisher: "ZYVONE",
  openGraph: {
    type: "website",
    url: "https://www.zyvone.site",
    siteName: "ZYVONE",
    title: "ZYVONE | SaaS Development, Mobile Apps & AI Automation",
    description:
      "ZYVONE builds SaaS products, mobile apps and online stores for founders. Explore our projects and see how we automate sales, orders and customer support.",
    images: [
      {
        url: "https://www.zyvone.site/og-image.png",
        width: 1200,
        height: 630,
        alt: "ZYVONE | SaaS Development, Mobile Apps & AI Automation",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@zyvone12",
    creator: "@zyvone12",
    images: ["https://www.zyvone.site/og-image.png"],
  },
  icons: {
    icon: { url: "/app-icon.png", sizes: "512x512", type: "image/png" },
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  manifest: "/manifest.json",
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
  verification: {
    google: "google442de89fc977bfee",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.zyvone.site/#organization",
    name: "ZYVONE",
    url: "https://www.zyvone.site",
    logo: "https://www.zyvone.site/app-icon.png",
    description:
      "ZYVONE builds SaaS products, mobile apps and online stores for founders. Explore our projects and see how we automate sales, orders and customer support.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+92 316 7697273",
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
    },
    sameAs: [
      "https://x.com/zyvone12",
      "https://www.linkedin.com/company/zyvonetech/posts/?feedView=all",
      "https://www.instagram.com/zyvone.official/",
      "https://www.facebook.com/profile.php?id=61594944182257",
    ],
    knowsAbout: [
      "SaaS Development",
      "AI Systems",
      "AI Agents",
      "Custom Software Development",
      "Web Applications",
      "Business Automation",
      "Next.js App Router",
      "Cloud Architecture",
    ],
    founder: [
      {
        "@type": "Person",
        "@id": "https://www.zyvone.site/#zubair",
        name: "Muhammad Zubair",
        jobTitle: "Founder, ZYVONE | Full-Stack SaaS & AI Developer",
        sameAs: [
          founderSocials.instagram,
          founderSocials.youtube,
          "https://www.linkedin.com/in/zubair-zyvone/",
          "https://x.com/ZubairAttari37",
          "https://github.com/ZubairCodes78",
        ],
      },
      {
        "@type": "Person",
        "@id": "https://www.zyvone.site/#hashir",
        name: "Hashir Ahmad",
        jobTitle: "Co-Founder, ZYVONE | Marketing Strategist & Web Developer",
        sameAs: [
          "https://www.instagram.com/co.founder.zyvone/",
          "https://x.com/HashirAhmad327",
          "https://www.linkedin.com/in/hashir-ahmad327/",
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${body.variable} ${italic.variable} ${display.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-[var(--bg)] text-[var(--text-primary)]" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
        <WAButton />
        <CaseStudyModal />
      </body>
    </html>
  );
}
