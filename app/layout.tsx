import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import {
  DEFAULT_OG_IMAGE,
  SHARED_OPEN_GRAPH,
  SHARED_TWITTER,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hanzla Ahmad — Freelance Full-Stack, Next.js & AI Engineer",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Hire Hanzla Ahmad for freelance Next.js & TypeScript web platforms, AI agent pipelines, and Linux backend systems. Production-ready builds, remote worldwide.",
  authors: [{ name: SITE_NAME, url: "https://github.com/hanzlaahmadcheema" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    ...SHARED_OPEN_GRAPH,
    title: "Hanzla Ahmad — Freelance Full-Stack, Next.js & AI Engineer",
    description:
      "Hire Hanzla Ahmad for freelance Next.js & TypeScript web platforms, AI agent pipelines, and Linux backend systems.",
    url: SITE_URL,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    ...SHARED_TWITTER,
    title: "Hanzla Ahmad — Freelance Full-Stack, Next.js & AI Engineer",
    description:
      "Hire Hanzla Ahmad for freelance Next.js & TypeScript web platforms, AI agent pipelines, and Linux backend systems.",
  },
};

const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('portfolio-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var theme = stored ? stored : (prefersDark ? 'dark' : 'light');
      if (theme === 'dark' || (theme === 'system' && prefersDark)) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
        document.documentElement.style.colorScheme = 'dark';
      } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-800 dark:text-[#E2E8F0] font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-900 dark:selection:text-cyan-300 transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
