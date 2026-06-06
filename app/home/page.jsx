// "use client";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Search,
//   FileText,
//   Zap,
//   Shield,
//   Globe,
//   TrendingUp,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "@/components/auth-provider";

// export default function HomePage() {
//   const router = useRouter();
//   const { isAuthenticated } = useAuth();

// const handleRedirect = (path) => {
//       if (isAuthenticated) {
//       router.push(path);
//     } else {
//       router.push(`/auth/signin?redirect=${path}`);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
//       <main className="flex-1">

//         {/* Hero Section */}
//         <section className="py-8 px-4">
//           <div className="max-w-7xl mx-auto text-center">
//             <h2 className="text-4xl font-bold mb-4">
//               <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
//                 Revolutionary
//               </span>{" "}
//               <span className="text-gray-800 dark:text-white">
//                 Legal Solutions
//               </span>
//             </h2>

//             <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
//               Experience the future of legal research with AI-powered document
//               management and intelligent case law search.
//             </p>

//             <div className="flex flex-wrap justify-center gap-4 mb-8">
//               <Badge className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
//                 <Zap className="w-4 h-4 mr-2" />
//                 AI-Powered
//               </Badge>
//               <Badge className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
//                 <Shield className="w-4 h-4 mr-2" />
//                 Secure & Compliant
//               </Badge>
//               <Badge className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
//                 <Globe className="w-4 h-4 mr-2" />
//                 Real-time Updates
//               </Badge>
//             </div>
//           </div>
//         </section>

//         {/* Feature Cards */}
//         <section className="py-6 px-4">
//           <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">

//             {/* CARD TEMPLATE */}
//             {[
//               {
//                 icon: Search,
//                 title: "AI Case Law Search",
//                 desc: "Quantum-powered search across Supreme Court, High Courts & ITAT cases.",
//                 list: [
//                   "Advanced semantic search",
//                   "Citation network analysis",
//                   "Real-time updates",
//                   "Precedent tracking",
//                 ],
//                 btn: "Explore Cases",
//                 color: "bg-blue-600 hover:bg-blue-700",
//                 path: "/case-laws",
//               },
//               {
//                 icon: FileText,
//                 title: "Smart Document Hub",
//                 desc: "AI-powered document generation and management.",
//                 list: [
//                   "Partnership deed generator",
//                   "HUF automation",
//                   "Reply templates",
//                   "Document analytics",
//                 ],
//                 btn: "Manage Documents",
//                 color: "bg-purple-600 hover:bg-purple-700",
//                 path: "/documents",
//               },
//               {
//                 icon: TrendingUp,
//                 title: "Valuation Intelligence",
//                 desc: "Professional property and asset valuation.",
//                 list: [
//                   "Property valuation",
//                   "Asset assessment",
//                   "Market analysis",
//                   "Compliance reports",
//                 ],
//                 btn: "Generate Reports",
//                 color: "bg-green-600 hover:bg-green-700",
//                 path: "/valuation",
//               },
//             ].map((card, index) => (
//               <Card
//                 key={index}
//                 className="flex flex-col p-6 bg-white dark:bg-gray-800 shadow-sm"
//               >
//                 <CardContent className="flex flex-col flex-1 p-0">

//                   <card.icon className="w-8 h-8 mb-3 text-primary" />

//                   <h3 className="text-lg font-semibold mb-2">
//                     {card.title}
//                   </h3>

//                   <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
//                     {card.desc}
//                   </p>

//                   <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-6">
//                     {card.list.map((item, i) => (
//                       <li key={i}>• {item}</li>
//                     ))}
//                   </ul>

//                   {/* BUTTON ALWAYS AT BOTTOM */}
//                   <div className="mt-auto">
//                     <Button
//                       className={`w-full ${card.color}`}
//                       onClick={() => handleRedirect(card.path)}
//                     >
//                       {card.btn}
//                     </Button>
//                   </div>

//                 </CardContent>
//               </Card>
//             ))}

//           </div>
//         </section>

//         {/* Stats Section (From Second Image) */}
//         <section className="py-10 bg-white dark:bg-gray-900">
//           <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

//             <div>
//               <div className="text-3xl font-bold text-blue-600">
//                 50,000+
//               </div>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Case Laws
//               </p>
//             </div>

//             <div>
//               <div className="text-3xl font-bold text-purple-600">
//                 10,000+
//               </div>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Documents
//               </p>
//             </div>

//             <div>
//               <div className="text-3xl font-bold text-green-600">
//                 5,000+
//               </div>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Users
//               </p>
//             </div>

//             <div>
//               <div className="text-3xl font-bold text-pink-600">
//                 99.9%
//               </div>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Uptime
//               </p>
//             </div>

//           </div>
//         </section>

//       </main>
//     </div>
//   );
// }

"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, FileText, Zap, Shield, Globe, TrendingUp } from "lucide-react";

import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [visitors, setVisitors] = useState(0);

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPhoneNumbers: 0,
    totalEmails: 0,
  });

  const handleRedirect = (path) => {
    if (isAuthenticated) {
      router.push(path);
    } else {
      router.push(`/auth/signin?redirect=${path}`);
    }
  };

  useEffect(() => {
    const createVisitor = async () => {
      try {
        await fetch("https://api.itaxeasy.com/api/visitorCount/create", {
          method: "POST",
        });
      } catch (error) {
        console.error("Visitor Create Error:", error);
      }
    };

    const loadStats = async () => {
      try {
        const visitorRes = await fetch(
          "https://api.itaxeasy.com/api/visitorCount/getAll",
        );

        const visitorData = await visitorRes.json();

        setVisitors(visitorData?.count || 0);

        const statsRes = await fetch("https://api.itaxeasy.com/api/cms/stats");

        const statsData = await statsRes.json();

        setStats(statsData?.data || {});
      } catch (error) {
        console.error("Stats Error:", error);
      }
    };

    createVisitor();
    loadStats();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {" "}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-8 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Revolutionary
              </span>{" "}
              <span className="text-gray-800 dark:text-white">
                Legal Solutions
              </span>
            </h2>

            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Experience the future of legal research with AI-powered document
              management and intelligent case law search.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                <Zap className="w-4 h-4 mr-2" />
                AI-Powered
              </Badge>

              <Badge className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
                <Shield className="w-4 h-4 mr-2" />
                Secure & Compliant
              </Badge>

              <Badge className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                <Globe className="w-4 h-4 mr-2" />
                Real-time Updates
              </Badge>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-6 px-4">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "AI Case Law Search",
                desc: "Quantum-powered search across Supreme Court, High Courts & ITAT cases.",
                list: [
                  "Advanced semantic search",
                  "Citation network analysis",
                  "Real-time updates",
                  "Precedent tracking",
                ],
                btn: "Explore Cases",
                color: "bg-blue-600 hover:bg-blue-700",
                path: "/case-laws",
              },
              {
                icon: FileText,
                title: "Smart Document Hub",
                desc: "AI-powered document generation and management.",
                list: [
                  "Partnership deed generator",
                  "HUF automation",
                  "Reply templates",
                  "Document analytics",
                ],
                btn: "Manage Documents",
                color: "bg-purple-600 hover:bg-purple-700",
                path: "/documents",
              },
              {
                icon: TrendingUp,
                title: "Valuation Intelligence",
                desc: "Professional property and asset valuation.",
                list: [
                  "Property valuation",
                  "Asset assessment",
                  "Market analysis",
                  "Compliance reports",
                ],
                btn: "Generate Reports",
                color: "bg-green-600 hover:bg-green-700",
                path: "/valuation",
              },
            ].map((card, index) => (
              <Card
                key={index}
                className="flex flex-col p-6 bg-white dark:bg-gray-800 shadow-sm"
              >
                <CardContent className="flex flex-col flex-1 p-0">
                  <card.icon className="w-8 h-8 mb-3 text-primary" />

                  <h3 className="text-lg font-semibold mb-2">{card.title}</h3>

                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {card.desc}
                  </p>

                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    {card.list.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Button
                      className={`w-full ${card.color}`}
                      onClick={() => handleRedirect(card.path)}
                    >
                      {card.btn}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-10 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="text-3xl font-bold text-blue-600">
                {visitors}+
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Visitors
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="text-3xl font-bold text-purple-600">
                {stats?.totalUsers || 0}+
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Users
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="text-3xl font-bold text-green-600">
                {stats?.totalPhoneNumbers || 0}+
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Phones
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="text-3xl font-bold text-pink-600">
                {stats?.totalEmails || 0}+
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Emails
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
