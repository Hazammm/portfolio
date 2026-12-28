import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import headshot from "@/assets/hazam-liaqat.jpg";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${profile.name} | AI Engineer & Certified Ethical Hacker`;
const description =
  "Hazam Liaqat is an AI engineer building LLM applications, AI agents and RAG systems with LangGraph, FastAPI and MCP, and a Certified Ethical Hacker (CEH).";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Hazam Liaqat",
    "AI Engineer",
    "Machine Learning Engineer",
    "LLM agents",
    "RAG",
    "LangGraph",
    "Model Context Protocol",
    "Computer Vision",
    "Certified Ethical Hacker",
    "CEH",
    "Cybersecurity",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  // Search Console ownership tags, set as Vercel environment variables when needed.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

// Runs before first paint: applies the saved (or system) color theme and enables reveal animations.
const themeScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)r.classList.add('dark');}catch(e){}})();`;

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

// Tells search engines this site is the profile page of one person, and which other profiles are theirs.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: profile.name,
      alternateName: [`${profile.name} Portfolio`, "Hazammm"],
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      dateModified: new Date().toISOString(),
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      alternateName: "Hazammm",
      jobTitle: "AI Engineer",
      description,
      url: siteUrl,
      image: `${siteUrl}${headshot.src}`,
      ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
      sameAs: [profile.linkedin, profile.github],
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of the Punjab" },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Ethical Hacker (CEH)",
        recognizedBy: { "@type": "Organization", name: "EC-Council" },
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Large Language Models",
        "AI Agents",
        "Retrieval-Augmented Generation",
        "Model Context Protocol",
        "Machine Learning",
        "Cybersecurity",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
