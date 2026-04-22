// src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/system/TooltipProvider";
import { SystemThemeProvider } from "@/context/SystemThemeContext";
import ConfirmationDialogHost from "@/components/system/ConfirmationDialogHost";
import AuthBootstrap from "@/components/system/AuthBootstrap";
import GlobalNotifierHost from "@/components/system/GlobalNotifierHost";
import { ModalProvider } from "@/components/system/modal/ModalProvider";
import SpotlightProvider from "@/components/spotlight/SpotlightProvider";
import ColdStartOverlay from "@/components/system/ColdStartOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://portfoliooss.vercel.app'),
  title: {
    template: "%s | Portfolio OS",
    default: "Portfolioos - Your Professional Portfolio",
  },
  description: "Create, manage, and share your professional portfolio seamlessly with PortfolioOS completely free without any coding, and management along with integrated AI.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "AI portfolio builder",
    "developer portfolio generator",
    "interactive portfolio",
    "career OS",
    "portfolio management system",
    "professional presence",
    "software engineer portfolio",
    "designer portfolio",
    "interactive CV",
    "dynamic resume"
  ],
  verification: {
    google: "l6kA3lR7AvNwxbd5wCQUyofcV15Zu49Y27Rz6qpHmtY",
  },
  openGraph: {
    title: "Portfolio OS - Your Portfolio as an Operating System",
    description: "Build and manage your professional portfolio with an interactive desktop OS experience. Free, customizable, and AI-powered.",
    type: "website",
    siteName: "PortfolioOS",
    images: [
      {
        url: "/logos/logo_portfolioos.png",
        width: 1200,
        height: 630,
        alt: "PortfolioOS Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio OS - Your Portfolio as an Operating System",
    description: "Build and manage your professional portfolio with an interactive desktop OS experience. Free, customizable, and AI-powered.",
    images: ["/logos/logo_portfolioos.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logos/logo_portfolioos.png",
    shortcut: "/logos/logo_portfolioos.png",
    apple: "/logos/logo_portfolioos.png",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "PortfolioOS",
                "url": process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": `${process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app"}/search?q={search_term_string}`
                  },
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "PortfolioOS",
                "url": process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app",
                "logo": `${process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app"}/logos/logo_portfolioos.png`,
                "sameAs": [
                  "https://twitter.com/portfolioos",
                  "https://github.com/portfolioos"
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "Product",
                "name": "PortfolioOS",
                "description": "Interactive desktop-style portfolio builder for developers and designers.",
                "brand": {
                  "@type": "Brand",
                  "name": "PortfolioOS"
                },
                "offers": {
                  "@type": "Offer",
                  "url": process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app",
                  "price": "0",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock"
                }
              }
            ])
          }}
        />
        <ModalProvider>
          <SystemThemeProvider>
            <AuthBootstrap />
            <GlobalNotifierHost />
            <TooltipProvider>
              <SpotlightProvider>
                {children}
              </SpotlightProvider>
              <ConfirmationDialogHost />
              <ColdStartOverlay />
            </TooltipProvider>
          </SystemThemeProvider>
        </ModalProvider>

      </body>
    </html>
  );
}
