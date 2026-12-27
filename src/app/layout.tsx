import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./projects/work.css";
import "@/components/home-selected-work.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollMotion } from "@/components/scroll-motion";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--font-heading",
  weight: "400 700",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

const instrumentSerif = localFont({
  src: "./fonts/instrument-serif.woff2",
  variable: "--font-instrument",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Rafa'na'ilah Septia, Software Engineer Portfolio", template: "%s, Rafa'na'ilah Septia" },
  description: "A portfolio of backend systems, artificial intelligence projects, and interactive applications by Rafa'na'ilah Septia.",
  keywords: ["Backend Engineer", "AI Enthusiast", "FastAPI", "LLM Integration", "Next.js", "TypeScript", "Developer Portfolio", "Software Engineer"],
  authors: [{ name: "Rafa'na'ilah Septia" }],
  metadataBase: new URL("https://ranaise.site"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rafa'na'ilah Septia, Software Engineer Portfolio",
    description: "Backend systems, artificial intelligence projects, and interactive applications.",
    url: "https://ranaise.site",
    siteName: "Rafa'na'ilah Septia Portfolio",
    type: "website",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Rafa'na'ilah Septia portfolio preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafa'na'ilah Septia, Software Engineer Portfolio",
    description: "Backend systems, artificial intelligence projects, and interactive applications.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/rn-logo.svg",
    shortcut: "/rn-logo.svg",
    apple: "/rn-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable}`}>
      <body id="top" className="min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ScrollMotion />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}



