// "use client";

// import { FC } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Users, Target, Eye, Heart, Award, Building, Library, Scale, FileText, Search, Gavel } from "lucide-react"

// export default function AboutPage() {

//   const teamMembers = [
//     {
//       name: "Mukul Bedi",
//       role: "Founder & CEO",
//       experience: "15+ years in Tax Law",
//       specialization: "Income Tax, GST",
//     },
//     {
//       name: "Sonali",
//       role: "Head of Legal Research",
//       experience: "12+ years in Legal Research",
//       specialization: "Case Law Analysis",
//     },
//     {
//       name: "Sonali",
//       role: "Technology Director",
//       experience: "10+ years in Legal Tech",
//       specialization: "AI & Legal Analytics",
//     },
//   ]

//   const values = [
//     {
//       icon: Target,
//       title: "Accuracy",
//       description: "We ensure every case law and document is thoroughly verified and up-to-date",
//     },
//     {
//       icon: Eye,
//       title: "Transparency",
//       description: "Clear, accessible legal information for all professionals",
//     },
//     {
//       icon: Heart,
//       title: "Client-Centric",
//       description: "Your success is our priority - we build tools that truly help",
//     },
//     {
//       icon: Award,
//       title: "Excellence",
//       description: "Continuous improvement and innovation in legal technology",
//     },
//   ]

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-pink-45 via-pink-45 to-white dark:from-slate-950 dark:via-blue-1000 dark:to-slate-950" >
//       <div className="container mx-auto px-4 py-12">

//         {/* Hero Section */}
//         <section className="py-2">
//           <div className="text-center max-w-4xl mx-auto space-y-4">
//             <h1
//               className="text-5xl md:text-6xl font-bold tracking-tight 
//              bg-gradient-to-r from-[#4F46E5] via-[#3B82F6] to-[#9333EA] 
//              bg-clip-text text-transparent font-poppins"
//             >
//               About E-Library
//             </h1>

//             <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
//               India's trusted legal research platform providing structured access to
//               case laws, legal documents, and professional resources for legal practitioners.
//             </p>
//           </div>
//         </section>


//         {/* Mission & Vision */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8  mt-10">
//           {/* Card 1 */}
//           <div className="rounded-2xl p-8 bg-gradient-to-br from-[#c4f5fa] via-[#d5f7fb] to-[#ffffff] dark:from-[#0F172A] dark:via-[#061236] dark:to-[#091f44] shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-all duration-300 hover:shadow-xl hover:-translate-y-1" > 
//              <div className="flex items-center mb-4">
//             <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00C9A7] text-white mr-3">
//               📘
//             </span>
//             <h3 className="text-xl font-semibold text-[#0F172A] dark:text-white font-poppins">
//               Our Mission
//             </h3>
//           </div>
//             <p className="text-[#374151] dark:text-gray-200 leading-relaxed font-inter">
//               To provide seamless access to digital resources, enabling continuous learning and
//               research for students, educators, and professionals worldwide.
//             </p>
//             <hr className="my-6 border-t border-[#E5E9F2]" /> <blockquote className="italic text-[#4B5563] text-sm"> “Empowering every learner with equal access to knowledge.” </blockquote>
//           </div>
//           <div className="rounded-2xl p-8 bg-gradient-to-br from-[#c4f5fa] via-[#d5f7fb] to-[#ffffff] dark:from-[#0F172A] dark:via-[#061236] dark:to-[#091f44] shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-all duration-300 hover:shadow-xl hover:-translate-y-1" >  <div className="flex items-center mb-4"> <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00C9A7] text-white mr-3"> 🌱
//           </span>  <h3 className="text-xl font-semibold text-[#0F172A] dark:text-white font-poppins"> Our Values </h3> </div> <p className="text-[#374151] dark:text-gray-200 leading-relaxed font-inter"> We value inclusivity, accessibility, and innovation — ensuring that knowledge is available to everyone, everywhere. </p> {/* Divider + quote */} <hr className="my-6 border-t border-[#E5E9F2]" /> <blockquote className="italic text-[#4B5563] text-sm"> “Knowledge should be open, shared, and empowering.” </blockquote> </div>
//           {/* Card 2 */}
//           <div className="rounded-2xl p-8 bg-gradient-to-br from-[#c4f5fa] via-[#d5f7fb] to-[#ffffff] dark:from-[#0F172A] dark:via-[#061236] dark:to-[#091f44] shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-all duration-300 hover:shadow-xl hover:-translate-y-1" > <div className="flex items-center mb-4">
//             <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00C9A7] text-white mr-3">
//               🌟
//             </span>
//             <h3 className="text-xl font-semibold text-[#0F172A] dark:text-white font-poppins">
//               Our Vision
//             </h3>
//           </div>
//             <p className="text-[#374151] dark:text-gray-200 leading-relaxed font-inter">
//               To become a global hub of knowledge, inspiring innovation and collaboration through
//               accessible, modern digital libraries.
//             </p>
//             <hr className="my-6 border-t border-[#E5E9F2]" /> <blockquote className="italic text-[#4B5563] text-sm"> “A world where knowledge flows freely, sparking innovation everywhere.” </blockquote>
//           </div>
//         </div>
//       </div>


//       {/* Our Story */}
//       <Card
//         className="
//               mb-16
//               bg-white dark:bg-slate-900
//               border border-slate-200 dark:border-slate-700
//               shadow-sm   
//               transition-shadow
//               hover:shadow-md
//               ml-6
//               mr-4
//               "
//       >
//         <CardHeader>
//           <CardTitle className="text-3xl font-semibold tracking-tight text-center text-blue-900 dark:text-blue-300">
//             E-Library Platform
//           </CardTitle>

//         </CardHeader>

//         <CardContent>
//           <div className="grid md:grid-cols-2 gap-12 items-start">

//             {/* Text Content */}
//             <div className="space-y-5">
//               <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
//                 Founded by experienced legal practitioners and technology experts,
//                 E-Library was created to solve the challenge of accessing structured,
//                 reliable Indian legal research and document generation tools.
//               </p>

//               <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
//                 The platform provides seamless access to verified case laws from
//                 ITAT, GST, Income Tax, High Courts, and the Supreme Court, enabling
//                 professionals to research, analyze, and apply legal information efficiently.
//               </p>

//               <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
//                 With intelligent document automation and standardized templates,
//                 E-Library helps practitioners save time, reduce errors, and maintain
//                 professional compliance.
//               </p>
//             </div>

//             {/* Stats (Clean & Minimal) */}
//             <div
//               className="
//                   rounded-xl
//                   border border-blue-200 dark:border-blue-800
//                   bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50
//                   dark:from-blue-900 dark:via-blue-800 dark:to-blue-900
//                   p-8
//                   shadow-lg
//                   transition-all duration-300 ease-out
//                   hover:-translate-y-1 hover:shadow-2xl
//                   active:translate-y-0 active:scale-[0.99]
//                   cursor-pointer
//                 "
//             >
//               <div className="grid grid-cols-2 gap-8 text-center">

//                 <div className="space-y-1">
//                   <div className="text-2xl font-semibold text-blue-900 dark:text-blue-300">
//                     10,000+
//                   </div>
//                   <div className="text-sm text-blue-700 dark:text-blue-400">
//                     Active Users
//                   </div>
//                 </div>

//                 <div className="space-y-1">
//                   <div className="text-2xl font-semibold text-blue-900 dark:text-blue-300">
//                     500,000+
//                   </div>
//                   <div className="text-sm text-blue-700 dark:text-blue-400">
//                     Case Laws
//                   </div>
//                 </div>

//                 <div className="space-y-1">
//                   <div className="text-2xl font-semibold text-blue-900 dark:text-blue-300">
//                     100+
//                   </div>
//                   <div className="text-sm text-blue-700 dark:text-blue-400">
//                     Templates
//                   </div>
//                 </div>

//                 <div className="space-y-1">
//                   <div className="text-2xl font-semibold text-blue-900 dark:text-blue-300">
//                     5+
//                   </div>
//                   <div className="text-sm text-blue-700 dark:text-blue-400">
//                     Court Categories
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//       {/* Our Values */}
//       <div className="mb-16 ml-4">
//         <h2 className="text-3xl font-semibold tracking-tight text-center text-blue-900 dark:text-blue-300 mb-9">
//           Our Values
//         </h2>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {values.map((value, index) => (
//             <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 ease-out text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:-translate-y-2 hover:bg-gradient-to-br hover:from-blue-50 hover:via-purple-50 hover:to-white dark:hover:from-gray-800 dark:hover:via-blue-900 dark:hover:to-purple-900" >
//               <CardHeader>
//                 <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-600 rounded-full flex items-center justify-center mb-4">
//                   <value.icon className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl text-gray-900 dark:text-white">{value.title}</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-muted-foreground dark:text-gray-400">{value.description}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* Services */}
//       <div className="mb-16">
//         <h2 className="text-3xl font-semibold tracking-tight text-center text-blue-900 dark:text-blue-300 mb-9">
//           Our Services</h2>
//         <Tabs defaultValue="case-laws" className="w-full">
//           <TabsList className="grid grid-cols-2 w-full max-w-lg mx-auto mb-8 bg-gray-100 dark:bg-gray-800">
//             <TabsTrigger value="case-laws" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-gray-900 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400">Case Law Database</TabsTrigger>
//             <TabsTrigger value="document-generation" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-gray-900 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400">Document Generation</TabsTrigger>
//           </TabsList>
//           <TabsContent value="case-laws" className="mt-6">
//             <div className="grid md:grid-cols-2 gap-8">
//               <Card className="border-0 shadow-lg rounded-xl
//                         bg-gradient-to-br from-blue-50 via-blue-100 to-purple-50
//                         dark:from-blue-900 dark:via-blue-800 dark:to-purple-900
//                         transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
//                 <CardHeader>
//                   <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 dark:from-blue-600 dark:to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-md">
//                     <Library className="h-8 w-8 text-white" />
//                   </div>
//                   <CardTitle className="text-xl text-center font-semibold text-slate-900 dark:text-white">
//                     Comprehensive Case Law Access
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4 text-slate-700 dark:text-slate-300">
//                   <p>E-Library provides access to over 500,000 case laws from multiple courts including:</p>
//                   <ul className="list-disc pl-6 space-y-2">
//                     <li>Supreme Court of India</li>
//                     <li>High Courts across all states</li>
//                     <li>Income Tax Appellate Tribunal (ITAT)</li>
//                     <li>GST Appellate Tribunal</li>
//                     <li>Consumer Forums and specialized courts</li>
//                   </ul>
//                   <p>Our advanced search algorithms help you quickly find relevant precedents and judgments for your legal research.</p>
//                 </CardContent>
//               </Card>
//               {/* Research & Analysis Tools Card */}
//               <Card className="border-0 shadow-lg rounded-xl
//                         bg-gradient-to-br from-teal-50 via-teal-100 to-green-50
//                         dark:from-teal-900 dark:via-teal-800 dark:to-green-900
//                         transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
//                 <CardHeader>
//                   <div className="mx-auto w-16 h-16 bg-gradient-to-br from-teal-500 to-green-500 dark:from-teal-600 dark:to-green-600 rounded-full flex items-center justify-center mb-4 shadow-md">
//                     <Search className="h-8 w-8 text-white" />
//                   </div>
//                   <CardTitle className="text-xl text-center font-semibold text-slate-900 dark:text-white">
//                     Research & Analysis Tools
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4 text-slate-700 dark:text-slate-300">
//                   <p>Our platform features specialized tools to enhance your legal research:</p>
//                   <ul className="list-disc pl-6 space-y-2">
//                     <li>Citation network visualization to track case references</li>
//                     <li>Advanced filtering by court, judge, date, and subject matter</li>
//                     <li>Similar cases suggestion engine</li>
//                     <li>Offline access to saved case laws</li>
//                     <li>PDF annotation and highlighting capabilities</li>
//                     <li>Personalized dashboard with saved searches and cases</li>
//                   </ul>
//                 </CardContent>
//               </Card>

//             </div>
//           </TabsContent>
//           <TabsContent value="document-generation" className="mt-6">
//             <div className="grid md:grid-cols-2 gap-8">
//               {/* Document Templates & Generation Card */}
//               <Card className="border-0 shadow-lg rounded-xl
//                           bg-gradient-to-br from-pink-50 via-rose-100 to-red-50
//                           dark:from-pink-900 dark:via-rose-900 dark:to-red-900
//                           transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
//                 <CardHeader>
//                   <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 dark:from-pink-600 dark:to-red-600 rounded-full flex items-center justify-center mb-4 shadow-md">
//                     <FileText className="h-8 w-8 text-white" />
//                   </div>
//                   <CardTitle className="text-xl text-center font-semibold text-slate-900 dark:text-white">
//                     Document Templates & Generation
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4 text-slate-700 dark:text-slate-300">
//                   <p>Create professional legal documents quickly with our extensive template library:</p>
//                   <ul className="list-disc pl-6 space-y-2">
//                     <li>Legal notices and demand letters</li>
//                     <li>Court petitions and applications</li>
//                     <li>Legal opinions and memorandums</li>
//                     <li>Contracts and agreements</li>
//                     <li>Tax filings and representations</li>
//                   </ul>
//                   <p>All templates are regularly updated to reflect the latest legal requirements and best practices.</p>
//                 </CardContent>
//               </Card>{/* Professional PDF Generation Card */}
//               <Card className="border-0 shadow-lg rounded-xl
//                           bg-gradient-to-br from-indigo-50 via-indigo-100 to-purple-50
//                           dark:from-indigo-900 dark:via-indigo-800 dark:to-purple-900
//                           transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
//                 <CardHeader>
//                   <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-md">
//                     <Gavel className="h-8 w-8 text-white" />
//                   </div>
//                   <CardTitle className="text-xl text-center font-semibold text-slate-900 dark:text-white">
//                     Professional PDF Generation
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4 text-slate-700 dark:text-slate-300">
//                   <p>Our advanced PDF generation system offers:</p>
//                   <ul className="list-disc pl-6 space-y-2">
//                     <li>Professional formatting with legal standards</li>
//                     <li>Integration of case law citations directly from our database</li>
//                     <li>Custom letterheads and branding options</li>
//                     <li>Digital signature capabilities</li>
//                     <li>Secure document storage and sharing</li>
//                     <li>Batch processing for multiple documents</li>
//                   </ul>
//                 </CardContent>
//               </Card>
//             </div>
//           </TabsContent>
//         </Tabs>
//       </div>

//       {/* Team */}
//       <div className="mb-20">
//         <h2 className="text-3xl font-semibold tracking-tight text-center text-blue-900 dark:text-blue-300 mb-8">
//           Meet Our Team
//         </h2>

//         <div className="grid md:grid-cols-3 gap-6 justify-items-center">
//           {teamMembers.map((member, index) => (
//             <Card
//               key={index}
//               className="
//         w-80
//         rounded-2xl
//         border border-slate-200 dark:border-slate-700
//         bg-white dark:bg-slate-900
//         shadow-md
//         transition-all duration-300 ease-out
//         hover:shadow-lg hover:-translate-y-1
//       "
//             >
//               <CardHeader className="text-center pb-3">
//                 {/* Icon Circle */}
//                 <div
//                   className="
//             w-20 h-20
//             rounded-full
//             mx-auto mb-3
//             flex items-center justify-center
//             bg-rose-50 dark:bg-rose-900/40
//             border border-rose-200 dark:border-rose-700
//             shadow-sm
//           "
//                 >
//                   <Users className="h-9 w-9 text-slate-600 dark:text-slate-300" />
//                 </div>

//                 {/* Name */}
//                 <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-100">
//                   {member.name}
//                 </CardTitle>

//                 {/* Role Badge */}
//                 <Badge
//                   className="
//             mt-1
//             px-3 py-0.5
//             bg-slate-100 dark:bg-slate-800
//             text-slate-700 dark:text-slate-300
//             border border-slate-200 dark:border-slate-700
//             text-xs
//           "
//                 >
//                   {member.role}
//                 </Badge>
//               </CardHeader>

//               {/* Content */}
//               <CardContent className="text-center space-y-1.5 pt-1">
//                 <p className="text-sm text-slate-600 dark:text-slate-400">
//                   {member.experience}
//                 </p>

//                 <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
//                   {member.specialization}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* Contact Info */}
//       <Card className=" border border-gray-200 dark:border-gray-700 rounded-xl bg-gradient-to-br from-blue-50 via-indigo-50 to-white dark:from-gray-900 dark:via-indigo-900 dark:to-gray-800 shadow-md transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-1 cursor-pointer text-gray-900 dark:text-white ">
//         <CardHeader>
//           <CardTitle className="text-3xl font-semibold text-center mb-8 text-rose-600 dark:text-rose-400">
//             Get In Touch
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid md:grid-cols-3 gap-8 text-center">

//             {/* Head Office */}
//             <div className="flex flex-col items-center space-y-2">
//               <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 mb-2">
//                 <Building className="h-6 w-6 text-blue-600 dark:text-blue-400" />
//               </div>
//               <h3 className="font-semibold text-lg">Head Office</h3>
//               <p className="text-sm text-gray-600 dark:text-gray-300">
//                 G 41, Tansen Rd, Defence Colony, Gandhi Nagar
//                 <br />
//                 Gwalior, Madhya Pradesh 474002
//                 <br />
//                 India
//               </p>
//             </div>

//             {/* Email */}
//             <div className="flex flex-col items-center space-y-2">
//               <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 mb-2">
//                 <span className="text-blue-600 dark:text-blue-400">📧</span>
//               </div>
//               <h3 className="font-semibold text-lg">Email</h3>
//               <p className="text-sm text-gray-600 dark:text-gray-300">
//                 info@itaxeasy.com
//               </p>
//             </div>

//             {/* Phone */}
//             <div className="flex flex-col items-center space-y-2">
//               <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 mb-2">
//                 <span className="text-blue-600 dark:text-blue-400">📞</span>
//               </div>
//               <h3 className="font-semibold text-lg">Phone</h3>
//               <p className="text-sm text-gray-600 dark:text-gray-300">
//                 +91 8770877270
//               </p>
//             </div>

//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }


"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Building, Scale, FileText, Search, Library } from "lucide-react"

export default function AboutPage() {

  const teamMembers = [
    {
      name: "Mukul Bedi",
      role: "Founder & CEO",
      experience: "15+ Years Experience",
      specialization: "Income Tax & GST",
    },
    {
      name: "Utkarsh Bedi",
      role: "Head of Legal Research",
      experience: "12+ Years Experience",
      specialization: "Case Law Analysis",
    },
    {
      name: "Technology Director",
      role: "Tech Lead",
      experience: "10+ Years Experience",
      specialization: "Legal Analytics",
    },
  ]

  const services = [
    {
      icon: Library,
      title: "Comprehensive Case Law Database",
      description:
        "Access verified judgments from Supreme Court, High Courts, ITAT and GST Tribunals with structured filtering.",
    },
    {
      icon: Search,
      title: "Advanced Legal Search",
      description:
        "Smart filtering by court, date, judge, subject and citation network analysis tools.",
    },
    {
      icon: FileText,
      title: "Document Generation",
      description:
        "Generate legal notices, petitions, agreements and tax documents using verified templates.",
    },
    {
      icon: Scale,
      title: "Professional Compliance Tools",
      description:
        "Integrated drafting assistance, citation support and professional formatting for legal accuracy.",
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-10">

        {/* Hero */}
        <section className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
            About E-Library
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional legal research platform providing structured access to verified case laws and document generation tools.
          </p>
        </section>

        {/* Mission / Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Mission", "Vision", "Values"].map((title, i) => (
            <Card key={i} className="shadow-sm rounded-md border">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 dark:text-gray-400">
                {title === "Mission" &&
                  "Deliver reliable legal intelligence and digital tools for professionals."}
                {title === "Vision" &&
                  "Build India's most trusted legal research ecosystem."}
                {title === "Values" &&
                  "Accuracy, transparency, innovation and client-first thinking."}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Platform Info */}
        <Card className="shadow-sm rounded-md border">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-center">
              E-Library Platform
            </CardTitle>
          </CardHeader>

          <CardContent className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-400">
            <div className="space-y-3">
              <p>
                Founded by legal professionals, E-Library solves the challenge of accessing structured Indian legal research.
              </p>
              <p>
                Provides verified case laws from ITAT, GST, High Courts and Supreme Court.
              </p>
              <p>
                Integrated document automation improves compliance and reduces drafting errors.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">10K+</div>
                <div className="text-xs">Users</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">5L+</div>
                <div className="text-xs">Case Laws</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">100+</div>
                <div className="text-xs">Templates</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">5+</div>
                <div className="text-xs">Court Types</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ===== FIXED SERVICES SECTION ===== */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-center">
            Our Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <Card
                key={index}
                className="shadow-sm rounded-md border hover:shadow-md transition"
              >
                <CardHeader className="flex items-center gap-3 pb-2">
                  <service.icon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  <CardTitle className="text-base">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="text-sm text-gray-600 dark:text-gray-400">
                  {service.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-center">Our Team</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {teamMembers.map((member, index) => (
              <Card key={index} className="shadow-sm rounded-md border text-center">
                <CardHeader className="pb-2">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <Users className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  </div>
                  <CardTitle className="text-base">{member.name}</CardTitle>
                  <Badge className="text-xs mt-1">{member.role}</Badge>
                </CardHeader>
                <CardContent className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                  <p>{member.experience}</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {member.specialization}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact */}
        <Card className="shadow-sm rounded-md border">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-center">
              Contact Information
            </CardTitle>
          </CardHeader>

          <CardContent className="grid md:grid-cols-3 gap-4 text-center text-sm text-gray-600 dark:text-gray-400">
            <div>
              <Building className="mx-auto w-5 h-5 mb-1 text-gray-600" />
              <p>Gwalior, Madhya Pradesh</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                info@itaxeasy.com
              </p>
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                +91 8770877270
              </p>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}