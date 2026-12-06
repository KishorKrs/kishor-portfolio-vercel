import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Software & Data Engineer`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Portfolio of Kishor Sharma — Software & Data Engineer in Japan (Universal Studios Japan, formerly Nankai Electric Railway & Cotiviti). Building high-volume data pipelines, AWS serverless systems, full-stack web apps, and 3D CAD viewers.",
  keywords: [
    "Kishor Sharma",
    "Software Engineer",
    "Data Engineer",
    "Full Stack Developer",
    "Universal Studios Japan",
    "AWS",
    "Python",
    "FastAPI",
    "Django",
    "React",
    "Next.js",
    "Three.js",
    "Tokyo",
    "Osaka",
  ],
  authors: [{ name: profile.name, url: profile.linkedinUrl }],
  openGraph: {
    title: `${profile.name} — Software & Data Engineer`,
    description: profile.headline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software & Data Engineer`,
    description: profile.headline,
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light') {
        document.documentElement.classList.add('light');
      } else if (!saved && window.matchMedia('(prefers-color-scheme: light)').matches) {
        document.documentElement.classList.add('light');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}
