// import type React from "react";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import Script from "next/script";
// import { lazy, Suspense } from "react";

// import { ThemeProvider } from "@/components/theme-provider";
// import { Toaster } from "@/components/ui/toaster";
// import { HydrationFix } from "@/components/hydration-fix";
// import AppLayouts from "@/layouts/AppLayouts";
// import { AuthProvider } from "@/components/auth-provider";

// import "./globals.css";

// const inter = Inter({ subsets: ["latin"] });

// /* Lazy Load Chatbot */
// const Chatbot = lazy(() => import("@/components/chatbot-gemini/index"));

// export const metadata: Metadata = {
//   title: "E-Library - Professional Legal Solutions",
//   description:
//     "AI-powered legal document management and case law research platform",
//   icons: {
//     icon: "/favicon.png",
//   },
// };

// const GA_MEASUREMENT_ID = "G-VG01L0GNKQ";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className={inter.className} suppressHydrationWarning>

//         {/* Razorpay Script */}
//         <Script
//           src="https://checkout.razorpay.com/v1/checkout.js"
//           strategy="beforeInteractive"
//         />

//         {/* Google Analytics (GA4) */}
//         <Script
//           src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
//           strategy="afterInteractive"
//         />

//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', '${GA_MEASUREMENT_ID}', {
//               page_path: window.location.pathname,
//             });
//           `}
//         </Script>

//         <HydrationFix />

//         <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
//           <AuthProvider>
//             <AppLayouts>
//               {children}

//               {/* Global Toaster */}
//               <Toaster />

//               {/* Global Chatbot */}
//               <Suspense fallback={null}>
//                 <div className="fixed bottom-6 right-6 z-50">
//                   <Chatbot />
//                 </div>
//               </Suspense>

//             </AppLayouts>
//           </AuthProvider>
//         </ThemeProvider>

//       </body>
//     </html>
//   );
// }

import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { lazy, Suspense } from "react";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { HydrationFix } from "@/components/hydration-fix";
import AppLayouts from "@/layouts/AppLayouts";
import { AuthProvider } from "@/components/auth-provider";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const Chatbot = lazy(() => import("@/components/chatbot-gemini/index"));

export const metadata: Metadata = {
  metadataBase: new URL("https://caselaw.co.in"),

  title: "E-Library - Professional Legal Solutions",

  description:
    "AI-powered legal document management and case law research platform",

  keywords: [
    "Case Law",
    "Legal Research",
    "Supreme Court",
    "High Court",
    "ITAT",
    "Income Tax",
    "GST",
    "Legal AI",
    "Document Management",
    "E-Library",
  ],

  applicationName: "E-Library",

  authors: [
    {
      name: "iTaxEasy",
      url: "https://caselaw.co.in",
    },
  ],

  creator: "iTaxEasy",

  publisher: "iTaxEasy",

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

  verification: {
    google: "mmGk_A1elV3VCG9Cd91v7WKgu_ZAlFtZ0h87N1kt-5o",
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  openGraph: {
    title: "E-Library - Professional Legal Solutions",
    description:
      "AI-powered legal document management and case law research platform",
    url: "https://caselaw.co.in",
    siteName: "E-Library",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "E-Library - Professional Legal Solutions",
    description:
      "AI-powered legal document management and case law research platform",
  },
};

const GA_MEASUREMENT_ID = "G-VG01L0GNKQ";
const ADSENSE_CLIENT = "ca-pub-1410576073384109";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en-IN" suppressHydrationWarning>
        <body className={inter.className} suppressHydrationWarning>
        {/* Razorpay */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
           anonymize_ip: true,
           });
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          id="google-adsense"
          async
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
        />

        <HydrationFix />

        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <AuthProvider>
            <AppLayouts>
              {children}

              <Toaster />

              <Suspense fallback={null}>
                <div className="fixed bottom-6 right-6 z-50">
                  <Chatbot />
                </div>
              </Suspense>
            </AppLayouts>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
