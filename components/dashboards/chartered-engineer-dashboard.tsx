// "use client";

// import React, { useMemo, useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { downloadValuationPDF } from "@/lib/pdf-generator";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { toast } from "@/hooks/use-toast";
// import {
//   Download,
//   Phone,
//   Mail,
//   MessageSquare,
//   FileText,
//   BookOpen,
//   Award,
//   MapPin,
//   Check,
//   FileCheck,
// } from "lucide-react";

// /* =========================================================
//    TYPES
// ========================================================= */
// interface ServiceItem {
//   id: number;
//   title: string;
//   description: string;
// }

// interface SampleCertificate {
//   id: number;
//   label: string;
// }

// interface FormData {
//   name: string;
//   email: string;
//   phone: string;
//   serviceNeeded: string;
//   message: string;
// }

// interface FormErrors {
//   name?: string;
//   email?: string;
//   phone?: string;
//   serviceNeeded?: string;
//   message?: string;
// }

// /* =========================================================
//    DATA
// ========================================================= */

// const initialServices: ServiceItem[] = [
//   {
//     id: 1,
//     title: "Building Structural Stability Certificate",
//     description:
//       "Certification for the structural integrity and stability of buildings for loan, mortgage, or compliance purposes.",
//   },
//   {
//     id: 2,
//     title: "Plant & Machinery Valuation",
//     description:
//       "Expert valuation of industrial equipment, machinery, and plants for financial, insurance, or asset management needs.",
//   },
//   {
//     id: 3,
//     title: "Construction Cost Estimation",
//     description:
//       "Valuation of residential, commercial, or industrial properties for banks, tax authorities, or legal purposes.",
//   },
//   {
//     id: 4,
//     title: "Property Valuation Certificate",
//     description:
//       "Valuation of residential, commercial, or industrial properties for banks, tax authorities, or legal purposes.",
//   },
//   {
//     id: 5,
//     title: "Technical Due Diligence",
//     description:
//       "	Comprehensive assessment of structural, mechanical, and technical aspects of properties and industrial facilities.",
//   },
//   {
//     id: 6,
//     title: "Project Completion Certificate",
//     description:
//       "Professional certification confirming completion of construction projects as per approved plans and specifications.",
//   },
//   {
//     id: 7,
//     title: "Defect Assessment Report",
//     description:
//       "	Detailed analysis of structural or construction defects with remedial recommendations.",
//   },
//   {
//     id: 8,
//     title: "FSI/FAR Certification",
//     description:
//       "Verification and certification of Floor Space Index or Floor Area Ratio for compliance with building regulations.",
//   },
//   {
//     id: 9,
//     title: "Expert Witness Services",
//     description:
//       "	Professional engineering testimony for court cases, arbitrations, and legal disputes.",
//   },
// ];

// const initialSampleCertificates: SampleCertificate[] = [
//   { id: 1, label: "Building Stability Certificate Sample" },
//   { id: 2, label: "Machinery Valuation Report Sample" },
//   { id: 3, label: "Property Valuation Certificate Sample" },
//   { id: 4, label: "Project Completion Certificate Sample" },
// ];

// const initialFormData: FormData = {
//   name: "",
//   email: "",
//   phone: "",
//   serviceNeeded: "",
//   message: "",
// };

// /* =========================================================
//    COMPONENT
// ========================================================= */
// export function CharteredEngineerDashboard() {
//   const [services] = useState<ServiceItem[]>(initialServices);
//   const [sampleCertificates] = useState<SampleCertificate[]>(
//     initialSampleCertificates,
//   );
//   const [formData, setFormData] = useState<FormData>(initialFormData);
//   const [formErrors, setFormErrors] = useState<FormErrors>({});
//   const [formSubmitted, setFormSubmitted] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   /* =========================================================
//      COMPACT DESIGN TOKENS
//   ========================================================= */
//   const pageBg = "bg-white dark:bg-gray-950";

//   const shell = "mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-6";

//   // compact card: p-3/p-4, gap-3, rounded-md, shadow-sm
//   const cardBase =
//     "border border-gray-200 dark:border-gray-800 rounded-md shadow-sm bg-white dark:bg-gray-900";
//   const cardHeader =
//     "px-3 py-3 sm:px-4 sm:py-3 border-b border-gray-100 dark:border-gray-800";
//   const cardContent = "px-3 py-3 sm:px-4 sm:py-4";

//   const titleRow = "flex items-center gap-2";
//   const iconWrap =
//     "flex items-center justify-center w-8 h-8 rounded-md bg-gray-100 dark:bg-gray-800";
//   const titleText =
//     "text-base sm:text-lg font-semibold text-gray-900 dark:text-white";

//   const paragraph = "text-sm text-gray-700 dark:text-gray-300 leading-6";
//   const subtle = "text-xs text-gray-500 dark:text-gray-400";

//   const inputBase =
//     "mt-1 h-9 text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

//   const labelBase = "text-sm text-gray-700 dark:text-gray-300 font-medium";

//   const sectionGap = "space-y-4"; // tighter than 12
//   const stackGap = "space-y-3"; // tighter than 6
//   const gridGap = "gap-3"; // tighter than 6/8

//   const phoneDigits = (v: string) => v.replace(/\D/g, "");

//   const updateFormField = (field: keyof FormData, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (formErrors[field])
//       setFormErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validateForm = () => {
//     const errors: FormErrors = {};

//     if (!formData.name.trim()) errors.name = "Name is required";

//     if (!formData.email.trim()) {
//       errors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       errors.email = "Email is invalid";
//     }

//     const digits = phoneDigits(formData.phone);
//     if (!digits) {
//       errors.phone = "Phone number is required";
//     } else if (!/^[0-9]{10}$/.test(digits)) {
//       errors.phone = "Enter a valid 10-digit phone number";
//     }

//     if (!formData.serviceNeeded)
//       errors.serviceNeeded = "Please select a service";

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateForm() || submitting) return;

//     setSubmitting(true);
//     try {
//       const response = await fetch("/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: formData.name,
//           email: formData.email,
//           phone: phoneDigits(formData.phone),
//           subject:
//             "Chartered Engineer Service Request: " + formData.serviceNeeded,
//           category: "Chartered Engineer",
//           message: `Service Requested: ${formData.serviceNeeded}\n\n${
//             formData.message?.trim() || "No additional message provided."
//           }`,
//         }),
//       });

//       const result = await response.json().catch(() => ({}));

//       if (response.ok && result?.success) {
//         setFormSubmitted(true);
//         toast({
//           title: "Email sent successfully ✅",
//           description:
//             "Your request has been emailed to our team. We'll contact you shortly.",
//           variant: "default",
//           className:
//             "bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-800",
//         });
//         setFormData(initialFormData);

//         setTimeout(() => setFormSubmitted(false), 3500);
//       } else {
//         toast({
//           title: "Email sending failed",
//           description:
//             result?.message || "An error occurred. Please try again.",
//           variant: "destructive",
//         });
//       }
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       toast({
//         title: "Email sending failed",
//         description: "An unexpected error occurred. Please try again later.",
//         variant: "destructive",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const serviceOptions = useMemo(
//     () => services.map((s) => s.title),
//     [services],
//   );

//   return (
//     <div className={`min-h-screen ${pageBg}`}>
//       {/* COMPACT HEADER */}
//       <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
//         <div className={`${shell} py-4`}>
//           <div className="flex flex-col items-center text-center gap-1">
//             <h1 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
//               Chartered Engineer Services – iTax Easy Private Limited
//             </h1>
//             <p className="text-sm text-gray-700 dark:text-gray-300">
//               Professional Engineering Certification & Valuation Services
//             </p>
//             <p className={subtle}>
//               Trusted since 2019 | Based in Gwalior, Serving PAN India
//             </p>
//           </div>
//         </div>
//       </header>

//       <main className={`${shell} py-5`}>
//         <div className={sectionGap}>
//           {/* WHO WE ARE */}
//           <Card className={cardBase}>
//             <CardHeader className={cardHeader}>
//               <CardTitle className={`${titleRow} ${titleText}`}>
//                 <span className={iconWrap}>
//                   <BookOpen className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                 </span>
//                 Who We Are
//               </CardTitle>
//             </CardHeader>
//             <CardContent className={`${cardContent} ${stackGap}`}>
//               <p className={paragraph}>
//                 <span className="font-semibold text-gray-900 dark:text-white">
//                   iTax Easy Private Limited
//                 </span>{" "}
//                 is a government‑registered, GST‑compliant, MSME‑certified
//                 company based in Gwalior, Madhya Pradesh. Established in 2019,
//                 we provide Chartered Engineer services for individuals,
//                 businesses, builders, banks, and legal professionals.
//               </p>
//               <p className={paragraph}>
//                 Services are led by a{" "}
//                 <span className="font-semibold text-gray-900 dark:text-white">
//                   Our services are led by a Registered Chartered Engineer
//                   (IEI)and Director of the company, ensuring technical accuracy,
//                   compliance, and timely delivery.
//                 </span>
//               </p>
//             </CardContent>
//           </Card>

//           {/* SERVICES TABLE (COMPACT + INFORMATION DENSE) */}
//           <Card className={cardBase}>
//             <CardHeader className={cardHeader}>
//               <CardTitle className={`${titleRow} ${titleText}`}>
//                 <span className={iconWrap}>
//                   <FileText className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                 </span>
//                 Our Chartered Engineer Services
//               </CardTitle>
//             </CardHeader>
//             <CardContent className={cardContent}>
//               <div className="overflow-x-auto rounded-md border border-gray-200 dark:border-gray-800">
//                 <table className="w-full text-sm">
//                   <thead>
//                     <tr className="bg-gray-50 dark:bg-gray-900">
//                       <th className="px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-800">
//                         Service
//                       </th>
//                       <th className="px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-800">
//                         Description
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {services.map((s) => (
//                       <tr
//                         key={s.id}
//                         className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors"
//                       >
//                         <td className="px-3 py-2 align-top font-medium text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800">
//                           {s.title}
//                         </td>
//                         <td className="px-3 py-2 align-top text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800">
//                           {s.description}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
//                 Need custom format as per bank/GDA/PWD/court? Mention it in the
//                 message.
//               </p>
//             </CardContent>
//           </Card>

//           {/* AUTHORIZED & RECOGNIZED (COMPACT GRID) */}
//           <Card className={cardBase}>
//             <CardHeader className={cardHeader}>
//               <CardTitle className={`${titleRow} ${titleText}`}>
//                 <span className={iconWrap}>
//                   <Award className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                 </span>
//                 Authorised & Recognised For
//               </CardTitle>
//             </CardHeader>
//             <CardContent className={cardContent}>
//               <ul className={`grid grid-cols-1 md:grid-cols-2 ${gridGap}`}>
//                 {[
//                   "Bank Mortgage & Loan Documentation",
//                   "Municipal / GDA / PWD / Smart City Compliance",
//                   "Legal Proceedings & Civil Engineering Disputes",
//                   "Government Tender & Licensing Requirements",
//                 ].map((item, idx) => (
//                   <li
//                     key={idx}
//                     className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
//                   >
//                     <Check className="h-4 w-4 text-green-600 dark:text-green-500 mt-0.5 shrink-0" />
//                     <span className="text-sm text-gray-800 dark:text-gray-200">
//                       {item}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>

//           {/* DOWNLOAD SAMPLES (COMPACT BUTTON-LIKE LINKS) */}

//           <Card className={cardBase}>
//             <CardHeader className={cardHeader}>
//               <CardTitle className={`${titleRow} ${titleText}`}>
//                 <span className={iconWrap}>
//                   <FileCheck className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                 </span>
//                 Download Sample Certificates
//               </CardTitle>
//             </CardHeader>

//             <CardContent className={cardContent}>
//               <div className="flex gap-3 overflow-x-auto pb-2">
//                 {sampleCertificates.map((cert) => (
//                   <button
//                     key={cert.id}
//                     onClick={() =>
//                       downloadValuationPDF({
//                         title: cert.label,
//                         clientName: "Sample Client",
//                         clientAddress: "Gwalior, Madhya Pradesh",
//                         reportDate: new Date().toLocaleDateString(),
//                         value: 0,
//                         description:
//                           "Sample Chartered Engineer certificate generated for preview.",
//                       })
//                     }
//                     className="flex items-center gap-3 whitespace-nowrap px-4 py-2 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors text-xs sm:text-sm font-medium shadow-sm"
//                   >
//                     <FileCheck className="h-4 w-4 text-gray-700 dark:text-gray-300" />
//                     <span className="truncate max-w-[180px]">{cert.label}</span>
//                     <Download className="h-4 w-4 text-blue-600" />
//                   </button>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//           {/* LOCATIONS + WHY CHOOSE (TWO COLUMN ON DESKTOP, COMPACT) */}
//           <div className={`grid grid-cols-1 lg:grid-cols-2 ${gridGap}`}>
//             <Card className={cardBase}>
//               <CardHeader className={cardHeader}>
//                 <CardTitle className={`${titleRow} ${titleText}`}>
//                   <span className={iconWrap}>
//                     <MapPin className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                   </span>
//                   Service Locations
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className={cardContent}>
//                 <p className={paragraph}>
//                   Headquartered in{" "}
//                   <span className="font-semibold text-gray-900 dark:text-white">
//                     Gwalior
//                   </span>
//                   , serving{" "}
//                   <span className="font-semibold text-gray-900 dark:text-white">
//                     Noida & PAN India
//                   </span>{" "}
//                   (online + site visits).
//                 </p>
//               </CardContent>
//             </Card>

//             <Card className={cardBase}>
//               <CardHeader className={cardHeader}>
//                 <CardTitle className={`${titleRow} ${titleText}`}>
//                   <span className={iconWrap}>
//                     <Check className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                   </span>
//                   Why Choose iTax Easy
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className={cardContent}>
//                 <ul className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
//                   {[
//                     "6+ Years Experience",
//                     "Certified CE (IEI)",
//                     "Bank/Legal Ready Formats",
//                     "Tax + Legal + Technical Team",
//                     "On-time Delivery",
//                     "Transparent Pricing",
//                   ].map((point, idx) => (
//                     <li
//                       key={idx}
//                       className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
//                     >
//                       <Check className="h-4 w-4 text-green-600 dark:text-green-500 mt-0.5 shrink-0" />
//                       <span className="text-sm text-gray-800 dark:text-gray-200">
//                         {point}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>
//           </div>

//           {/* CONSULTATION FORM + CONTACT (TWO COLUMN ON DESKTOP) */}
//           <div className={`grid grid-cols-1 lg:grid-cols-2 ${gridGap}`}>
//             <Card className={cardBase}>
//               <CardHeader className={cardHeader}>
//                 <CardTitle className={`${titleRow} ${titleText}`}>
//                   <span className={iconWrap}>
//                     <MessageSquare className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                   </span>
//                   Book a Consultation
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className={cardContent}>
//                 {formSubmitted ? (
//                   <div className="py-4 text-center">
//                     <div className="mx-auto mb-3 w-10 h-10 rounded-md bg-green-50 dark:bg-green-900/30 flex items-center justify-center border border-green-200 dark:border-green-900">
//                       <Check className="h-5 w-5 text-green-700 dark:text-green-300" />
//                     </div>
//                     <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
//                       Request submitted
//                     </h3>
//                     <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
//                       We emailed your request to{" "}
//                       <span className="font-semibold">info@itaxeasy.com</span>.
//                     </p>
//                     <Button
//                       onClick={() => setFormSubmitted(false)}
//                       className="mt-3 h-9 px-4 rounded-md shadow-sm"
//                     >
//                       Submit Another
//                     </Button>
//                   </div>
//                 ) : (
//                   <form onSubmit={handleSubmit} className={stackGap}>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                       <div>
//                         <Label htmlFor="name" className={labelBase}>
//                           Name
//                         </Label>
//                         <Input
//                           id="name"
//                           value={formData.name}
//                           onChange={(e) =>
//                             updateFormField("name", e.target.value)
//                           }
//                           className={inputBase}
//                           placeholder="Your full name"
//                         />
//                         {formErrors.name && (
//                           <p className="mt-1 text-xs text-red-600 dark:text-red-400">
//                             {formErrors.name}
//                           </p>
//                         )}
//                       </div>

//                       <div>
//                         <Label htmlFor="phone" className={labelBase}>
//                           Phone
//                         </Label>
//                         <Input
//                           id="phone"
//                           type="tel"
//                           value={formData.phone}
//                           onChange={(e) =>
//                             updateFormField("phone", e.target.value)
//                           }
//                           className={inputBase}
//                           placeholder="10-digit mobile"
//                           inputMode="numeric"
//                         />
//                         {formErrors.phone && (
//                           <p className="mt-1 text-xs text-red-600 dark:text-red-400">
//                             {formErrors.phone}
//                           </p>
//                         )}
//                       </div>
//                     </div>

//                     <div>
//                       <Label htmlFor="email" className={labelBase}>
//                         Email
//                       </Label>
//                       <Input
//                         id="email"
//                         type="email"
//                         value={formData.email}
//                         onChange={(e) =>
//                           updateFormField("email", e.target.value)
//                         }
//                         className={inputBase}
//                         placeholder="you@email.com"
//                       />
//                       {formErrors.email && (
//                         <p className="mt-1 text-xs text-red-600 dark:text-red-400">
//                           {formErrors.email}
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <Label htmlFor="service" className={labelBase}>
//                         Service Needed
//                       </Label>
//                       <Select
//                         value={formData.serviceNeeded}
//                         onValueChange={(value) =>
//                           updateFormField("serviceNeeded", value)
//                         }
//                       >
//                         <SelectTrigger className={`${inputBase} mt-1`}>
//                           <SelectValue placeholder="Select a service" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {serviceOptions.map((t) => (
//                             <SelectItem key={t} value={t}>
//                               {t}
//                             </SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
//                       {formErrors.serviceNeeded && (
//                         <p className="mt-1 text-xs text-red-600 dark:text-red-400">
//                           {formErrors.serviceNeeded}
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <Label htmlFor="message" className={labelBase}>
//                         Message (Optional)
//                       </Label>
//                       <Textarea
//                         id="message"
//                         value={formData.message}
//                         onChange={(e) =>
//                           updateFormField("message", e.target.value)
//                         }
//                         className="mt-1 min-h-[88px] text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="Format required / bank name / location / urgency..."
//                       />
//                     </div>

//                     <Button
//                       type="submit"
//                       disabled={submitting}
//                       className="h-9 w-full rounded-md shadow-sm"
//                     >
//                       {submitting ? "Sending..." : "Request Certification"}
//                     </Button>

//                     <p className="text-xs text-gray-500 dark:text-gray-400">
//                       Tip: Add property location / purpose (loan, legal, tender)
//                       for faster response.
//                     </p>
//                   </form>
//                 )}
//               </CardContent>
//             </Card>

//             <Card className={cardBase}>
//               <CardHeader className={cardHeader}>
//                 <CardTitle className={`${titleRow} ${titleText}`}>
//                   <span className={iconWrap}>
//                     <Mail className="h-4 w-4 text-gray-900 dark:text-gray-100" />
//                   </span>
//                   Contact
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className={`${cardContent} ${stackGap}`}>
//                 <div className="grid grid-cols-1 gap-3">
//                   <div className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
//                     <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
//                     <p className="text-sm text-gray-800 dark:text-gray-200">
//                       G-41, Gandhi Nagar, Padav, Gwalior (MP)
//                     </p>
//                   </div>
//                   <div className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
//                     <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
//                     <p className="text-sm text-gray-800 dark:text-gray-200">
//                       Sat1, 811, Logix Zest Blossom sector 143 Noida (UP){" "}
//                     </p>
//                   </div>

//                   <div className="flex items-center gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
//                     <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
//                     <a
//                       href="tel:+918770877270"
//                       className="text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline"
//                     >
//                       +91 8770877270
//                     </a>
//                   </div>
//                   <div className="flex items-center gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
//                     <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />

//                     <a
//                       href="https://mail.google.com/mail/?view=cm&fs=1&to=info@itaxeasy.com&su=Support%20Query%20-%20iTaxEasy"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline"
//                     >
//                       info@itaxeasy.com
//                     </a>
//                   </div>
//                 </div>

//                 <a
//                   href="https://wa.me/8770877270"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-md shadow-sm bg-green-600 hover:bg-green-700 text-white font-semibold text-sm transition-colors"
//                 >
//                   {/* WhatsApp Icon */}
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-4 w-4"
//                     fill="currentColor"
//                     viewBox="0 0 24 24"
//                     aria-hidden="true"
//                   >
//                     <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.17 1.6 5.97L0 24l6.3-1.65A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zM12 22a9.94 9.94 0 01-5.3-1.53l-.38-.23-3.74.98.99-3.64-.25-.38A9.94 9.94 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.13-7.47c-.28-.14-1.65-.81-1.91-.9-.26-.1-.45-.14-.64.14-.19.28-.74.9-.91 1.09-.17.19-.34.21-.62.07-.28-.14-1.18-.43-2.25-1.37-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.31.42-.46.14-.15.19-.26.28-.43.09-.17.05-.32-.02-.46-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.47-.64-.48h-.55c-.17 0-.46.07-.7.32-.24.25-.92.9-.92 2.19s.94 2.54 1.07 2.72c.13.18 1.85 2.83 4.48 3.97.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z" />
//                   </svg>
//                   WhatsApp Support
//                 </a>

//                 <p className="text-xs text-gray-500 dark:text-gray-400">
//                   Working hours: 10:00 AM – 7:00 PM (IST)
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// export default CharteredEngineerDashboard;


"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadValuationPDF } from "@/lib/pdf-generator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import {
  Download,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  BookOpen,
  Award,
  MapPin,
  Check,
  FileCheck,
} from "lucide-react";

/* =========================================================
   TYPES
========================================================= */
interface ServiceItem {
  id: number;
  title: string;
  description: string;
}

interface SampleCertificate {
  id: number;
  label: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  clientAddress: string;
  serviceNeeded: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  clientAddress?: string;
  serviceNeeded?: string;
  message?: string;
}

/* =========================================================
   DATA
========================================================= */
const initialServices: ServiceItem[] = [
  {
    id: 1,
    title: "Building Structural Stability Certificate",
    description:
      "Certification for the structural integrity and stability of buildings for loan, mortgage, or compliance purposes.",
  },
  {
    id: 2,
    title: "Plant & Machinery Valuation",
    description:
      "Expert valuation of industrial equipment, machinery, and plants for financial, insurance, or asset management needs.",
  },
  {
    id: 3,
    title: "Construction Cost Estimation",
    description:
      "Valuation of residential, commercial, or industrial properties for banks, tax authorities, or legal purposes.",
  },
  {
    id: 4,
    title: "Property Valuation Certificate",
    description:
      "Valuation of residential, commercial, or industrial properties for banks, tax authorities, or legal purposes.",
  },
  {
    id: 5,
    title: "Technical Due Diligence",
    description:
      "Comprehensive assessment of structural, mechanical, and technical aspects of properties and industrial facilities.",
  },
  {
    id: 6,
    title: "Project Completion Certificate",
    description:
      "Professional certification confirming completion of construction projects as per approved plans and specifications.",
  },
  {
    id: 7,
    title: "Defect Assessment Report",
    description:
      "Detailed analysis of structural or construction defects with remedial recommendations.",
  },
  {
    id: 8,
    title: "FSI/FAR Certification",
    description:
      "Verification and certification of Floor Space Index or Floor Area Ratio for compliance with building regulations.",
  },
  {
    id: 9,
    title: "Expert Witness Services",
    description:
      "Professional engineering testimony for court cases, arbitrations, and legal disputes.",
  },
];

const initialSampleCertificates: SampleCertificate[] = [
  { id: 1, label: "Building Stability Certificate Sample" },
  { id: 2, label: "Machinery Valuation Report Sample" },
  { id: 3, label: "Property Valuation Certificate Sample" },
  { id: 4, label: "Project Completion Certificate Sample" },
];

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  clientAddress: "",
  serviceNeeded: "",
  message: "",
};

/* =========================================================
   COMPONENT
========================================================= */
export function CharteredEngineerDashboard() {
  const [services] = useState<ServiceItem[]>(initialServices);
  const [sampleCertificates] = useState<SampleCertificate[]>(
    initialSampleCertificates,
  );
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  /* =========================================================
     DESIGN TOKENS
  ========================================================= */
  const pageBg = "bg-white dark:bg-gray-950";
  const shell = "mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-6";
  const cardBase =
    "border border-gray-200 dark:border-gray-800 rounded-md shadow-sm bg-white dark:bg-gray-900";
  const cardHeader =
    "px-3 py-3 sm:px-4 sm:py-3 border-b border-gray-100 dark:border-gray-800";
  const cardContent = "px-3 py-3 sm:px-4 sm:py-4";
  const titleRow = "flex items-center gap-2";
  const iconWrap =
    "flex items-center justify-center w-8 h-8 rounded-md bg-gray-100 dark:bg-gray-800";
  const titleText =
    "text-base sm:text-lg font-semibold text-gray-900 dark:text-white";
  const paragraph = "text-sm text-gray-700 dark:text-gray-300 leading-6";
  const subtle = "text-xs text-gray-500 dark:text-gray-400";
  const inputBase =
    "mt-1 h-9 text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
  const textareaBase =
    "mt-1 min-h-[88px] text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
  const labelBase = "text-sm text-gray-700 dark:text-gray-300 font-medium";
  const sectionGap = "space-y-4";
  const stackGap = "space-y-3";
  const gridGap = "gap-3";

  const phoneDigits = (v: string) => v.replace(/\D/g, "");

  const updateFormField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = () => {
    const errors: FormErrors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    const digits = phoneDigits(formData.phone);
    if (!digits) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(digits)) {
      errors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.clientAddress.trim()) {
      errors.clientAddress = "Client address is required";
    }

    if (!formData.serviceNeeded) {
      errors.serviceNeeded = "Please select a service";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || submitting) return;

    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: phoneDigits(formData.phone),
          subject:
            "Chartered Engineer Service Request: " + formData.serviceNeeded,
          category: "Chartered Engineer",
          message: `Client Name: ${formData.name}
Email: ${formData.email}
Phone: ${phoneDigits(formData.phone)}
Client Address: ${formData.clientAddress}
Service Requested: ${formData.serviceNeeded}

Additional Message:
${formData.message?.trim() || "No additional message provided."}`,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result?.success) {
        setFormSubmitted(true);

        toast({
          title: "Email sent successfully ✅",
          description:
            "Your request has been emailed to our team. You can now download the certificate with your submitted details.",
          variant: "default",
          className:
            "bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-800",
        });
      } else {
        toast({
          title: "Email sending failed",
          description:
            result?.message || "An error occurred. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Email sending failed",
        description: "An unexpected error occurred. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCertificateDownload = (certificateLabel: string) => {
    if (!validateForm()) {
      toast({
        title: "Fill required details first",
        description:
          "Please complete Name, Email, Phone, Client Address, and Service Needed before downloading the certificate.",
        variant: "destructive",
      });
      return;
    }
downloadValuationPDF({

  title: certificateLabel,

  clientName: formData.name.trim(),

  clientAddress: formData.clientAddress.trim(),

  reportDate: new Date().toLocaleDateString("en-IN"),

  description: `
Service Requested: ${formData.serviceNeeded}

Client Email: ${formData.email}

Client Phone: ${phoneDigits(formData.phone)}

Additional Notes:
${formData.message?.trim() || "No additional message provided."}
`

});
    toast({
      title: "Certificate downloaded successfully",
      description: "Your PDF has been generated with the submitted form data.",
      variant: "default",
    });
  };

  const serviceOptions = useMemo(
    () => services.map((s) => s.title),
    [services],
  );

  return (
    <div className={`min-h-screen ${pageBg}`}>
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className={`${shell} py-4`}>
          <div className="flex flex-col items-center text-center gap-1">
            <h1 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
              Chartered Engineer Services – iTax Easy Private Limited
            </h1>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Professional Engineering Certification & Valuation Services
            </p>
            <p className={subtle}>
              Trusted since 2019 | Based in Gwalior, Serving PAN India
            </p>
          </div>
        </div>
      </header>

      <main className={`${shell} py-5`}>
        <div className={sectionGap}>
          <Card className={cardBase}>
            <CardHeader className={cardHeader}>
              <CardTitle className={`${titleRow} ${titleText}`}>
                <span className={iconWrap}>
                  <BookOpen className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                </span>
                Who We Are
              </CardTitle>
            </CardHeader>
            <CardContent className={`${cardContent} ${stackGap}`}>
              <p className={paragraph}>
                <span className="font-semibold text-gray-900 dark:text-white">
                  iTax Easy Private Limited
                </span>{" "}
                is a government-registered, GST-compliant, MSME-certified
                company based in Gwalior, Madhya Pradesh. Established in 2019,
                we provide Chartered Engineer services for individuals,
                businesses, builders, banks, and legal professionals.
              </p>
              <p className={paragraph}>
                Services are led by a{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                  Registered Chartered Engineer (IEI) and Director of the
                  company
                </span>
                , ensuring technical accuracy, compliance, and timely delivery.
              </p>
            </CardContent>
          </Card>

          <Card className={cardBase}>
            <CardHeader className={cardHeader}>
              <CardTitle className={`${titleRow} ${titleText}`}>
                <span className={iconWrap}>
                  <FileText className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                </span>
                Our Chartered Engineer Services
              </CardTitle>
            </CardHeader>
            <CardContent className={cardContent}>
              <div className="overflow-x-auto rounded-md border border-gray-200 dark:border-gray-800">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-900">
                      <th className="px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-800">
                        Service
                      </th>
                      <th className="px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-800">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((s) => (
                      <tr
                        key={s.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors"
                      >
                        <td className="px-3 py-2 align-top font-medium text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800">
                          {s.title}
                        </td>
                        <td className="px-3 py-2 align-top text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800">
                          {s.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Need custom format as per bank/GDA/PWD/court? Mention it in the
                message.
              </p>
            </CardContent>
          </Card>

          <Card className={cardBase}>
            <CardHeader className={cardHeader}>
              <CardTitle className={`${titleRow} ${titleText}`}>
                <span className={iconWrap}>
                  <Award className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                </span>
                Authorised & Recognised For
              </CardTitle>
            </CardHeader>
            <CardContent className={cardContent}>
              <ul className={`grid grid-cols-1 md:grid-cols-2 ${gridGap}`}>
                {[
                  "Bank Mortgage & Loan Documentation",
                  "Municipal / GDA / PWD / Smart City Compliance",
                  "Legal Proceedings & Civil Engineering Disputes",
                  "Government Tender & Licensing Requirements",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
                  >
                    <Check className="h-4 w-4 text-green-600 dark:text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-800 dark:text-gray-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className={cardBase}>
            <CardHeader className={cardHeader}>
              <CardTitle className={`${titleRow} ${titleText}`}>
                <span className={iconWrap}>
                  <FileCheck className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                </span>
                Download Sample Certificates
              </CardTitle>
            </CardHeader>

            <CardContent className={cardContent}>
              <div className="mb-3 rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-700 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-300">
                Fill the consultation form below first. The downloaded PDF will
                use your submitted Name, Address, Email, Phone, Service, and
                current date.
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {sampleCertificates.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => handleCertificateDownload(cert.label)}
                    className="flex items-center gap-3 whitespace-nowrap px-4 py-2 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors text-xs sm:text-sm font-medium shadow-sm"
                  >
                    <FileCheck className="h-4 w-4 text-gray-700 dark:text-gray-300" />
                    <span className="truncate max-w-[220px]">{cert.label}</span>
                    
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className={`grid grid-cols-1 lg:grid-cols-2 ${gridGap}`}>
            <Card className={cardBase}>
              <CardHeader className={cardHeader}>
                <CardTitle className={`${titleRow} ${titleText}`}>
                  <span className={iconWrap}>
                    <MapPin className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                  </span>
                  Service Locations
                </CardTitle>
              </CardHeader>
              <CardContent className={cardContent}>
                <p className={paragraph}>
                  Headquartered in{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Gwalior
                  </span>
                  , serving{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Noida & PAN India
                  </span>{" "}
                  (online + site visits).
                </p>
              </CardContent>
            </Card>

            <Card className={cardBase}>
              <CardHeader className={cardHeader}>
                <CardTitle className={`${titleRow} ${titleText}`}>
                  <span className={iconWrap}>
                    <Check className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                  </span>
                  Why Choose iTax Easy
                </CardTitle>
              </CardHeader>
              <CardContent className={cardContent}>
                <ul className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
                  {[
                    "6+ Years Experience",
                    "Certified CE (IEI)",
                    "Bank/Legal Ready Formats",
                    "Tax + Legal + Technical Team",
                    "On-time Delivery",
                    "Transparent Pricing",
                  ].map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
                    >
                      <Check className="h-4 w-4 text-green-600 dark:text-green-500 mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-800 dark:text-gray-200">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className={`grid grid-cols-1 lg:grid-cols-2 ${gridGap}`}>
            <Card className={cardBase}>
              <CardHeader className={cardHeader}>
                <CardTitle className={`${titleRow} ${titleText}`}>
                  <span className={iconWrap}>
                    <MessageSquare className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                  </span>
                  Book a Consultation
                </CardTitle>
              </CardHeader>

              <CardContent className={cardContent}>
                {formSubmitted ? (
                  <div className="py-4 text-center">
                    <div className="mx-auto mb-3 w-10 h-10 rounded-md bg-green-50 dark:bg-green-900/30 flex items-center justify-center border border-green-200 dark:border-green-900">
                      <Check className="h-5 w-5 text-green-700 dark:text-green-300" />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      Request submitted
                    </h3>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                      We emailed your request to{" "}
                      <span className="font-semibold">info@itaxeasy.com</span>.
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      You can now download any certificate with this submitted
                      data.
                    </p>
                    <Button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="mt-3 h-9 px-4 rounded-md shadow-sm"
                    >
                      Edit Details
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className={stackGap}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="name" className={labelBase}>
                          Name
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) =>
                            updateFormField("name", e.target.value)
                          }
                          className={inputBase}
                          placeholder="Your full name"
                        />
                        {formErrors.name && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="phone" className={labelBase}>
                          Phone
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            updateFormField("phone", e.target.value)
                          }
                          className={inputBase}
                          placeholder="10-digit mobile"
                          inputMode="numeric"
                        />
                        {formErrors.phone && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {formErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className={labelBase}>
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          updateFormField("email", e.target.value)
                        }
                        className={inputBase}
                        placeholder="you@email.com"
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="clientAddress" className={labelBase}>
                        Client Address
                      </Label>
                      <Textarea
                        id="clientAddress"
                        value={formData.clientAddress}
                        onChange={(e) =>
                          updateFormField("clientAddress", e.target.value)
                        }
                        className={textareaBase}
                        placeholder="Enter full client address"
                      />
                      {formErrors.clientAddress && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                          {formErrors.clientAddress}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="service" className={labelBase}>
                        Service Needed
                      </Label>
                      <Select
                        value={formData.serviceNeeded}
                        onValueChange={(value) =>
                          updateFormField("serviceNeeded", value)
                        }
                      >
                        <SelectTrigger className={`${inputBase} mt-1`}>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formErrors.serviceNeeded && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                          {formErrors.serviceNeeded}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="message" className={labelBase}>
                        Message / Property / Machinery Details
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) =>
                          updateFormField("message", e.target.value)
                        }
                        className={textareaBase}
                        placeholder="Property details, machinery details, bank name, purpose, urgency, etc."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-9 w-full rounded-md shadow-sm"
                    >
                      {submitting ? "Sending..." : "Request Certification"}
                    </Button>

                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      After submitting, use the certificate buttons above to
                      download a PDF with your actual submitted details.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>

            <Card className={cardBase}>
              <CardHeader className={cardHeader}>
                <CardTitle className={`${titleRow} ${titleText}`}>
                  <span className={iconWrap}>
                    <Mail className="h-4 w-4 text-gray-900 dark:text-gray-100" />
                  </span>
                  Contact
                </CardTitle>
              </CardHeader>

              <CardContent className={`${cardContent} ${stackGap}`}>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
                    <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-gray-800 dark:text-gray-200">
                      G-41, Gandhi Nagar, Padav, Gwalior (MP)
                    </p>
                  </div>

                  <div className="flex items-start gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
                    <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-gray-800 dark:text-gray-200">
                      Sat1, 811, Logix Zest Blossom sector 143 Noida (UP)
                    </p>
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
                    <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <a
                      href="tel:+918770877270"
                      className="text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline"
                    >
                      +91 8770877270
                    </a>
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-md border border-gray-200 dark:border-gray-800">
                    <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=info@itaxeasy.com&su=Support%20Query%20-%20iTaxEasy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline"
                    >
                      info@itaxeasy.com
                    </a>
                  </div>
                </div>

                <a
                  href="https://wa.me/8770877270"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-md shadow-sm bg-green-600 hover:bg-green-700 text-white font-semibold text-sm transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.17 1.6 5.97L0 24l6.3-1.65A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zM12 22a9.94 9.94 0 01-5.3-1.53l-.38-.23-3.74.98.99-3.64-.25-.38A9.94 9.94 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.13-7.47c-.28-.14-1.65-.81-1.91-.9-.26-.1-.45-.14-.64.14-.19.28-.74.9-.91 1.09-.17.19-.34.21-.62.07-.28-.14-1.18-.43-2.25-1.37-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.31.42-.46.14-.15.19-.26.28-.43.09-.17.05-.32-.02-.46-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.47-.64-.48h-.55c-.17 0-.46.07-.7.32-.24.25-.92.9-.92 2.19s.94 2.54 1.07 2.72c.13.18 1.85 2.83 4.48 3.97.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z" />
                  </svg>
                  WhatsApp Support
                </a>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Working hours: 10:00 AM – 7:00 PM (IST)
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CharteredEngineerDashboard;