import type { Metadata } from "next";
import Script from "next/script";
import type React from "react";
import { SubscriptionProvider } from "@/lib/subscription-context";

export const metadata: Metadata = {
  title: "Dashboard | E-Library by iTax Easy",
  description:
    "Access legal case laws, tax circulars, documents, credits, and valuation tools inside E-Library by iTax Easy.",
  keywords: [
    "E-Library",
    "iTax Easy",
    "Case Laws",
    "ITAT",
    "GST",
    "Tax Circulars",
    "Legal Research",
    "Valuation",
    "Document Library",
  ],
  
  robots: {
    index: false, // ✅ dashboard private (recommended)
    follow: false,
  },
  openGraph: {
    title: "Dashboard | E-Library by iTax Easy",
    description:
      "Your private dashboard for case law research, documents, tax circulars, and credits.",
    type: "website",
    siteName: "E-Library by iTax Easy",
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {/* ✅ Google Analytics (GA4) */}
      {GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      ) : null}

      {/* ✅ Providers */}
      <SubscriptionProvider>{children}</SubscriptionProvider>
    </>
  );
}