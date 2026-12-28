import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${profile.name} | AI Engineer`;
const description =
  "Hazam Liaqat is an AI engineer building LLM applications, AI agents and RAG systems with LangGraph, FastAPI and MCP, and a Certified Ethical Hacker (CEH).";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${profile.name} Portfolio`,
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
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

// Runs before first paint: applies the saved (or system) color theme and enables reveal animations.
const themeScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)r.classList.add('dark');}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Engineer",
  url: siteUrl,
  ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
  sameAs: [profile.linkedin, profile.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of the Punjab" },
  address: { "@type": "PostalAddress", addressLocality: "Jhelum", addressRegion: "Punjab", addressCountry: "PK" },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Certified Ethical Hacker (CEH)",
    recognizedBy: { "@type": "Organization", name: "EC-Council" },
  },
  knowsAbout: ["Machine Learning", "Deep Learning", "LLM Agents", "RAG", "Cybersecurity", "Computer Vision"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
