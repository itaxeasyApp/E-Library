// import type React from "react";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import Script from "next/script";


// import { ThemeProvider } from "@/components/theme-provider";
// import { AuthProvider } from "@/components/auth-provider";
// import { Toaster } from "@/components/ui/toaster";
// import { HydrationFix } from "@/components/hydration-fix";
// import AppLayouts from "@/layouts/AppLayouts";

// import "./globals.css";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "E-Library - Professional Legal Solutions",
//   description:
//     "AI-powered legal document management and case law research platform",
//   icons: {
//     icon: "/favicon.png",
//   },
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className={inter.className} suppressHydrationWarning>
//         {/* HydrationFix must be a client component */}
//         <HydrationFix />

//         <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
//           <AuthProvider>
//             <AppLayouts>
//               {children}
//               <Toaster />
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

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { HydrationFix } from "@/components/hydration-fix";
import AppLayouts from "@/layouts/AppLayouts";
import { AuthProvider } from "@/components/auth-provider";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "E-Library - Professional Legal Solutions",
  description:
    "AI-powered legal document management and case law research platform",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>

        {/* Razorpay Script */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />

        <HydrationFix />

        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <AuthProvider>
            <AppLayouts>
              {children}
              <Toaster />
            </AppLayouts>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
