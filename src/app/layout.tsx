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
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app"),
  title: {
    template: "%s | Portfoliooss",
    default: "Portfoliooss | Your Professional Portfolio",
  },
  description:
    "Portfoliooss is a living portfolio builder that helps you create and maintain a professional portfolio without coding. Update projects, skills, experience, and certifications anytime from a simple admin dashboard with instant live changes.",
  applicationName: "Portfoliooss",
  category: "portfolio builder",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "portfoliooss",
    "portfolio os",
    "portfoliooss.com",
    "portfoliooss.vercel.app",
    "living portfolio",
    "portfolio website",
    "living portfolio builder",
    "portfolio builder",
    "portfolio website builder",
    "professional portfolio builder",
    "online portfolio builder",
    "interactive portfolio",
    "dynamic portfolio website",
    "update portfolio without coding",
    "portfolio update without redeploy",
    "portfolio admin dashboard",
    "developer portfolio builder",
    "designer portfolio builder",
    "personal portfolio website",
    "resume portfolio builder",
    "portfolio like resume",
    "always updated portfolio",
    "no code portfolio builder",
    "AI portfolio builder",
    "career portfolio platform"
  ],
  verification: {
    google: "l6kA3lR7AvNwxbd5wCQUyofcV15Zu49Y27Rz6qpHmtY",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Portfoliooss | Portfolio Builder to Keep Your Portfolio Updated",
    description:
      "Build a portfolio you will actually keep updated. Portfoliooss lets you edit projects, skills, experience, and more anytime from an admin dashboard with no coding, no rebuilding, and no redeploying.",
    type: "website",
    url: "/",
    siteName: "Portfoliooss",
    locale: "en_US",
    images: [
      {
        url: "/logos/logo_portfolioos.png",
        width: 1200,
        height: 630,
        alt: "Portfoliooss portfolio builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfoliooss | Build Once, Update Forever",
    description:
      "Create a living portfolio that stays current with your career. Update your portfolio like your resume without touching code.",
    images: ["/logos/logo_portfolioos.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
                "name": "Portfoliooss",
                "url": process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app",
                "description": "Portfoliooss is a living portfolio builder that helps professionals keep their portfolio current without coding.",
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Portfoliooss",
                "url": process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app",
                "logo": `${process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app"}/logos/logo_portfolioos.png`,
              },
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "Portfoliooss",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web",
                "url": process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app",
                "description": "A living portfolio platform for building and maintaining a professional portfolio that stays current with your career.",
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "USD"
                },
                "featureList": [
                  "Living portfolio updates",
                  "No-code admin dashboard",
                  "Instant live changes",
                  "Interactive desktop-style portfolio",
                  "AI-assisted portfolio setup"
                ],
                "creator": {
                  "@type": "Organization",
                  "name": "Portfoliooss"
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
