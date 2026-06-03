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
    "Portfoliooss is a modern portfolio builder that lets you update your projects, skills, experience, and certifications anytime from a no-code admin dashboard. Changes go live instantly — no coding, no rebuilding, no redeploying.",

  applicationName: "Portfoliooss",
  category: "portfolio builder",

  alternates: {
    canonical: "/",
  },

  keywords: [
    // Brand & direct searches
    "portfoliooss",
    "portfoliooss.com",
    "portfoliooss.vercel.app",
    "portfolio os",
    "portfolioos",
    "portfoliooss app",
    "portfoliooss login",
    "portfoliooss dashboard",
    "portfoliooss review",
    "portfoliooss portfolio builder",

    // Core product intent
    "portfolio builder",
    "portfolio platform",
    "online portfolio builder",
    "web portfolio builder",
    "online portfolio",
    "web portfolio",
    "living portfolio builder",
    "living portfolio platform",
    "portfolio builder",
    "portfolio website builder",
    "professional portfolio builder",
    "online portfolio builder",
    "personal portfolio website",
    "career portfolio platform",
    "portfolio builder no coding",
    "portfolio builder no code",
    "no code portfolio builder",
    "portfolio builder free",
    "free portfolio website builder",
    "portfolio builder with admin dashboard",
    "portfolio builder with dashboard",
    "editable portfolio website",
    "dynamic portfolio website",
    "interactive portfolio website",

    // Update / maintenance intent
    "update portfolio without coding",
    "update portfolio without rebuilding",
    "update portfolio without redeploy",
    "portfolio update without redeploy",
    "portfolio admin dashboard",
    "portfolio that stays updated",
    "always updated portfolio",
    "portfolio like resume",
    "portfolio you can keep updated",
    "portfolio website you can edit anytime",
    "keep portfolio updated",
    "portfolio maintenance made easy",
    "portfolio without git deploy",
    "portfolio without build step",
    "instant portfolio updates",

    // Resume & AI intent
    "resume to portfolio converter",
    "upload resume get portfolio",
    "AI portfolio builder",
    "AI portfolio generator",
    "AI resume to portfolio",
    "portfolio from resume PDF",
    "portfolio from resume DOCX",
    "AI powered portfolio website",
    "portfolio builder with AI",
    "auto generate portfolio from resume",

    // Role-specific intent
    "developer portfolio builder",
    "software developer portfolio",
    "frontend developer portfolio builder",
    "backend developer portfolio builder",
    "fullstack developer portfolio",
    "designer portfolio builder",
    "UX designer portfolio website",
    "graphic designer portfolio builder",
    "data scientist portfolio builder",
    "engineer portfolio website",
    "product manager portfolio builder",
    "freelancer portfolio website",
    "job seeker portfolio builder",

    // Feature intent
    "portfolio with live updates",
    "portfolio with instant changes",
    "portfolio with projects section",
    "portfolio with skills section",
    "portfolio with experience section",
    "portfolio with certifications section",
    "portfolio with admin panel",
    "interactive desktop portfolio",
    "desktop style portfolio website",
    "portfolio website with dashboard",
    "portfolio with resume upload",
    "portfolio website for career growth",

    // Competitor-comparison intent (generic)
    "better than static portfolio website",
    "portfolio website without github pages",
    "portfolio website without gatsby",
    "portfolio website that updates automatically",
    "portfolio website for recruiters",
    "portfolio website for job search",

    // Templates & Design intent
    "portfolio templates",
    "dynamic portfolio templates",
    "linux os portfolio template",
    "multiple portfolio layouts",
    "customizable portfolio themes",
    "portfolio builder with templates",
    "switch portfolio templates without coding",
    
    // How-to intent
    "how to build a portfolio website without coding",
    "how to keep portfolio updated",
    "how to create a living portfolio",
    "how to create a portfolio",
    "online portfolio buider",
    "web portfolio builder",
    "web portfolio",
    "online portfolio",
    "how to make portfolio look current",
    "how to update portfolio easily",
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
    title: "Portfoliooss — The Smart Portfolio Builder",
    description:
      "Portfoliooss is the ultimate portfolio builder that lets you edit projects, skills, experience, and instantly switch templates from a simple admin dashboard — no coding, no rebuilding, no redeploying. Your portfolio updates like your resume.",
    type: "website",
    url: "/",
    siteName: "Portfoliooss",
    locale: "en_US",
    images: [
      {
        url: "/logos/logo_portfolioos.png",
        width: 1200,
        height: 630,
        alt: "Portfoliooss — Living Portfolio Builder. Build once, update forever.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Portfoliooss | Build Once, Update Forever — No Code Portfolio Builder",
    description:
      "Portfoliooss is the living portfolio platform designed to stay current with your career. Upload your resume, get a portfolio instantly, and keep it fresh from a no-code admin dashboard.",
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
    other: {
      rel: "portfoliooss.png",
      url: "/logos/portfoliooss.png",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://portfoliooss.vercel.app";

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              // 1. WebSite — enables Google Sitelinks Search Box
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": `${baseUrl}/#website`,
                "name": "Portfoliooss",
                "alternateName": [
                  "Portfolio OS",
                  "PortfolioOSS",
                  "Portfolioos",
                  "Living Portfolio Builder",
                ],
                "url": baseUrl,
                "description":
                  "Portfoliooss is a living portfolio builder that lets professionals build and maintain a portfolio that stays current — updated like a resume with dynamic template choices, not a static code project.",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": `${baseUrl}/search?q={search_term_string}`,
                  },
                  "query-input": "required name=search_term_string",
                },
              },

              // 2. Organization
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": `${baseUrl}/#organization`,
                "name": "Portfoliooss",
                "alternateName": "Portfolio OS",
                "url": baseUrl,
                "logo": {
                  "@type": "ImageObject",
                  "url": `${baseUrl}/logos/logo_portfolioos.png`,
                  "width": 512,
                  "height": 512,
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "email": "portfolioos.app@gmail.com",
                  "contactType": "customer support",
                },
                "sameAs": [
                  "https://www.instagram.com/portfoliooss",
                  "https://portfoliooss.vercel.app",
                ],
              },

              // 3. SoftwareApplication — helps rank in app/tool searches
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "@id": `${baseUrl}/#software`,
                "name": "Portfoliooss",
                "alternateName": [
                  "Portfolio OS",
                  "Portfolio Builder",
                  "No-Code Portfolio Builder",
                ],
                "applicationCategory": "BusinessApplication",
                "applicationSubCategory": "Portfolio Builder",
                "operatingSystem": "Web, iOS, Android",
                "url": baseUrl,
                "description":
                  "Portfoliooss is a portfolio builder platform that lets developers, designers, and professionals build a portfolio website and keep it updated anytime from a no-code admin dashboard. Upload your resume, auto-generate your portfolio with AI, choose from multiple dynamic templates, and share a live URL that always reflects your latest work.",
                "screenshot": `${baseUrl}/logos/logo_portfolioos.png`,
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "USD",
                  "description": "Free to get started. Build and maintain your portfolio at no cost.",
                },
                "featureList": [
                  "One-click portfolio builder ",
                  "Professional portfolio at no cost",
                  "Living portfolio that stays current with your career",
                  "No-code admin dashboard for instant updates",
                  "Resume AI — upload PDF or DOCX resume and auto-generate your portfolio",
                  "Summarize AI — generate professional summaries for each portfolio section",
                  "Instant live changes — no rebuild, no redeploy, no git commit",
                  "Sections: projects, skills, experience, certifications, achievements",
                  "Multiple dynamic templates including Linux OS style",
                  "Interactive desktop-style public portfolio",
                  "Unique shareable public URL per user",
                  "Update portfolio like you update your resume",
                  "Built with Next.js, React, Spring Boot, PostgreSQL, Framer Motion",
                ],
                "creator": {
                  "@type": "Organization",
                  "name": "Portfoliooss",
                  "@id": `${baseUrl}/#organization`,
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Portfoliooss",
                  "@id": `${baseUrl}/#organization`,
                },
              },

              // 4. WebPage — main landing page
              {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${baseUrl}/#webpage`,
                "url": baseUrl,
                "name": "Portfoliooss — Living Portfolio Builder | Build Once, Update Forever",
                "description":
                  "Build a professional portfolio website that you will actually keep updated. Portfoliooss lets you edit projects, skills, experience, and certifications anytime from a simple no-code admin dashboard with instant live changes.",
                "isPartOf": { "@id": `${baseUrl}/#website` },
                "about": { "@id": `${baseUrl}/#software` },
                "breadcrumb": {
                  "@type": "BreadcrumbList",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Home",
                      "item": baseUrl,
                    },
                  ],
                },
                "inLanguage": "en-US",
                "dateModified": new Date().toISOString().split("T")[0],
              },

              // 5. FAQPage — pulls FAQ directly from the site content for rich results
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is Portfoliooss?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Portfoliooss is a portfolio builder platform that lets developers, designers, professionals and many more build and maintain a professional portfolio website from a no-code admin dashboard. It helps you create your portfolio that stays current with your career, with instant updates and multiple design templates.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "How can Portfoliooss help me build my professional portfolio?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Portfoliooss lets you build a professional portfolio with just your resume. Upload your resume, and Portfoliooss will automatically generate a complete portfolio with all your projects, skills, experience, and many more. You can then customize it from a admin dashboard and share your live portfolio URL.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "Do I need coding skills to update my portfolio?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Not at all. You edit everything from a simple admin dashboard — fill in forms, click save, and your changes go live instantly. If you can update your LinkedIn profile, you can update Portfoliooss.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "How often can I update my portfolio?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "As often as you want — daily, weekly, or monthly. Portfoliooss is designed to stay fresh with your career, and updates happen instantly with zero technical overhead.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "Can I convert my resume to a portfolio automatically?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Yes. Upload your PDF or DOCX resume and the Resume AI feature automatically extracts your details into structured portfolio sections. No need to fill every field manually.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "What happens when I add a new project months later?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Log into the admin dashboard, add the project details, and save. It takes seconds — no code change, no rebuild, no redeployment needed.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "Is Portfoliooss free to use?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Yes. Portfoliooss is free to get started. Create your account, build your living portfolio, and keep it updated at no cost.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "Who is Portfoliooss for?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Portfoliooss is built for developers, designers, data scientists, product managers, freelancers, and any professional who wants a portfolio website that stays current with their career without needing to touch code every time something changes.",
                    },
                  },
                  {
                    "@type": "Question",
                    "name": "How is Portfoliooss different from static portfolio builders?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Static portfolio builders require you to edit code, rebuild, and redeploy whenever you want to make a change. Portfoliooss eliminates that entirely — you update content in a dashboard, click save, and the live portfolio reflects it immediately. It's designed for ongoing maintenance, not just a one-time launch.",
                    },
                  },
                ],
              },

              // 6. HowTo — targets "how to" searches with step-by-step rich result
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                "name": "How to Build a Portfolio ?",
                "description":
                  "Create a professional portfolio website that stays current with your career using Portfoliooss — no coding required.",
                "totalTime": "PT10M",
                "step": [
                  {
                    "@type": "HowToStep",
                    "position": 1,
                    "name": "Sign up and open your admin dashboard",
                    "text":
                      "Create a free account at portfoliooss.vercel.app. Once logged in, you land in your private admin dashboard where you control all portfolio content.",
                  },
                  {
                    "@type": "HowToStep",
                    "position": 2,
                    "name": "Upload your resume or fill in guided fields",
                    "text":
                      "Use Resume AI to upload your PDF or DOCX resume and auto-generate your portfolio structure in one click, or manually fill in sections for projects, skills, experience, and certifications.",
                  },
                  {
                    "@type": "HowToStep",
                    "position": 3,
                    "name": "Save and go live instantly",
                    "text":
                      "Click save in the dashboard. Your public portfolio at portfoliooss.vercel.app/username reflects the update immediately — no build step, no deploy, no waiting.",
                  },
                  {
                    "@type": "HowToStep",
                    "position": 4,
                    "name": "Keep it updated like your resume",
                    "text":
                      "Return to the dashboard whenever something changes — a new project, a new skill, a new role. Updates take minutes and keep your portfolio fresh for recruiters and clients.",
                  },
                ],
              },

              // 7. ItemList — feature highlights for potential rich results
              {
                "@context": "https://schema.org",
                "@type": "ItemList",
                "name": "Portfoliooss Key Features",
                "description": "Core features of the Portfoliooss living portfolio builder",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "No-Code Admin Dashboard",
                    "description":
                      "Edit your portfolio from a simple dashboard. No code editor, no terminal, no git. Update like you update a document.",
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Instant Live Changes",
                    "description":
                      "Click save and your public portfolio updates immediately. No rebuild, no redeploy, no waiting.",
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Resume AI — Auto-Generate from Resume",
                    "description":
                      "Upload your PDF or DOCX resume and AI extracts and structures it into your portfolio automatically.",
                  },
                  {
                    "@type": "ListItem",
                    "position": 4,
                    "name": "Summarize AI",
                    "description":
                      "Generate professional, impact-driven summaries for projects, experience, and profile sections using AI.",
                  },
                  {
                    "@type": "ListItem",
                    "position": 5,
                    "name": "Interactive Desktop-Style Portfolio",
                    "description":
                      "A distinctive, engaging public portfolio design that stands out to recruiters and clients.",
                  },
                  {
                    "@type": "ListItem",
                    "position": 6,
                    "name": "Free to Get Started",
                    "description":
                      "Create your living portfolio at no cost. No credit card required.",
                  },
                ],
              },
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