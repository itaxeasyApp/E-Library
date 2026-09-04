// "use client";

// import React, { useState } from "react";
// import {
//   ArrowLeft,
//   ChevronDown,
//   ChevronUp,
//   Loader2,
//   Lock,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { getCaseDetail } from "../actions";
// import { useCreditService } from "@/services/credit-service";
// import { toast } from "@/hooks/use-toast";
// import { pdf } from "@react-pdf/renderer";
// import JudgmentPDF from "@/components/pdf/JudgementPDF";

// interface PublicCase {
//   tid: number;
//   title: string;
//   publishdate: string;
//   docsource: string;
//   numcites: number;
//   numcitedby: number;
//   divtype: string;
//   courtcopy: boolean;
//   headline: string;
// }

// interface CaseData {
//   success: boolean;
//   data: {
//     tid: number;
//     publishdate: string;
//     title: string;
//     doc: string;
//     numcites: number;
//     numcitedby: number;
//     docsource: string;
//     citetid: number;
//     divtype: string;
//     courtcopy: boolean;
//     query_alert: any;
//     agreement: boolean;
//   };
//   error?: string;
// }

// interface CaseInfo {
//   caseTitle: string;
//   parties: string;
//   caseNumber: string;
//   assessmentYear: string;
//   judges: string;
//   hearingDate: string;
//   pronouncementDate: string;
// }

// export default function CasePage({
//   publicCase,
// }: {
//   publicCase: PublicCase;
// }) {
//   const router = useRouter();

//   const [caseData, setCaseData] = useState<CaseData>({
//     success: true,
//     data: {
//       tid: publicCase.tid,
//       publishdate: publicCase.publishdate,
//       title: publicCase.title,
//       doc: "",
//       numcites: publicCase.numcites,
//       numcitedby: publicCase.numcitedby,
//       docsource: publicCase.docsource,
//       citetid: 0,
//       divtype: publicCase.divtype,
//       courtcopy: publicCase.courtcopy,
//       query_alert: null,
//       agreement: false,
//     },
//   });

//   const [loading, setLoading] = useState(false);
//   const [unlocking, setUnlocking] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [activeTab, setActiveTab] = useState("overview");
//   const [showFullJudgment, setShowFullJudgment] = useState(false);
//   const [judgmentUnlocked, setJudgmentUnlocked] = useState(false);

//   const {
//     spendCredits,
//     hasEnoughCredits,
//     creditCosts,
//   } = useCreditService();

//   const tid = publicCase.tid;

//   /*
//    * Convert HTML judgment content to readable plain text.
//    * Used only for PDF generation.
//    */
//   const stripHtmlTags = (html: string) => {
//     let text = html
//       .replace(/<p[^>]*>/gi, "")
//       .replace(/<\/p>/gi, "\n\n")
//       .replace(/<h1[^>]*>/gi, "\n\n")
//       .replace(/<\/h1>/gi, "\n\n")
//       .replace(/<h2[^>]*>/gi, "\n\n")
//       .replace(/<\/h2>/gi, "\n\n")
//       .replace(/<h3[^>]*>/gi, "\n\n")
//       .replace(/<\/h3>/gi, "\n\n")
//       .replace(/<h[4-6][^>]*>/gi, "\n")
//       .replace(/<\/h[4-6]>/gi, "\n")
//       .replace(/<ul[^>]*>|<ol[^>]*>/gi, "\n")
//       .replace(/<\/ul>|<\/ol>/gi, "\n")
//       .replace(/<li[^>]*>/gi, "\n   • ")
//       .replace(/<\/li>/gi, "")
//       .replace(/<tr[^>]*>/gi, "\n")
//       .replace(/<td[^>]*>/gi, "\t")
//       .replace(/<\/td>|<\/tr>/gi, "")
//       .replace(/<br\s*\/?>/gi, "\n")
//       .replace(/<div[^>]*>/gi, "")
//       .replace(/<\/div>/gi, "\n")
//       .replace(/<blockquote[^>]*>/gi, '\n\n"')
//       .replace(/<\/blockquote>/gi, '"\n\n')
//       .replace(/<b[^>]*>|<strong[^>]*>/gi, "")
//       .replace(/<\/b>|<\/strong>/gi, "")
//       .replace(/<i[^>]*>|<em[^>]*>/gi, "")
//       .replace(/<\/i>|<\/em>/gi, "");

//     text = text.replace(/<[^>]*>?/gm, "");

//     text = text
//       .replace(/&nbsp;/g, " ")
//       .replace(/&amp;/g, "&")
//       .replace(/&lt;/g, "<")
//       .replace(/&gt;/g, ">")
//       .replace(/&quot;/g, '"')
//       .replace(/&rsquo;|&#39;/g, "'")
//       .replace(/&lsquo;/g, "'")
//       .replace(/&ldquo;|&rdquo;/g, '"')
//       .replace(/&ndash;/g, "–")
//       .replace(/&mdash;/g, "—")
//       .replace(/&sect;/g, "§")
//       .replace(/&para;/g, "¶")
//       .replace(/&reg;/g, "®")
//       .replace(/&copy;/g, "©")
//       .replace(/&trade;/g, "™");

//     text = text
//       .replace(/(\d+)\.(\d+)\.(\d+)/g, "$1.$2.$3 ")
//       .replace(/(\d+)\.(\d+)/g, "$1.$2 ")
//       .replace(/(\d+)\./g, "\n$1. ")
//       .replace(/\(([ivx]+)\)/gi, "($1) ")
//       .replace(/\(([a-z])\)/g, "($1) ")
//       .replace(/\n{3,}/g, "\n\n")
//       .replace(/\s{2,}/g, " ")
//       .trim();

//     return text;
//   };

//   /*
//    * Extract information from the full judgment.
//    * This runs only after the user unlocks the judgment.
//    */
//   const extractCaseInfo = (htmlContent: string): CaseInfo => {
//     const parser = new DOMParser();
//     const doc = parser.parseFromString(htmlContent, "text/html");

//     const titleElement = doc.querySelector(".doc_title");
//     const preElements = doc.querySelectorAll("pre");

//     const caseTitle = titleElement?.textContent || "";
//     let parties = "";
//     let caseNumber = "";
//     let assessmentYear = "";
//     let judges = "";
//     let hearingDate = "";
//     let pronouncementDate = "";

//     if (preElements.length > 0) {
//       const firstPre = preElements[0].textContent || "";

//       const itaMatch = firstPre.match(
//         /ITA No[.\s]*(\d+\/[A-Z]+\/\d+)/i
//       );

//       if (itaMatch) {
//         caseNumber = itaMatch[1];
//       }

//       const ayMatch = firstPre.match(
//         /Assessment Years?\s*:\s*(\d{4}-\d{2})/i
//       );

//       if (ayMatch) {
//         assessmentYear = ayMatch[1];
//       }

//       const hearingMatch = firstPre.match(
//         /Date of Hearing\s*:\s*([0-9\/]+)/i
//       );

//       if (hearingMatch) {
//         hearingDate = hearingMatch[1];
//       }

//       const pronouncementMatch = firstPre.match(
//         /Date of Pronouncement\s*:\s*([0-9\/]+)/i
//       );

//       if (pronouncementMatch) {
//         pronouncementDate = pronouncementMatch[1];
//       }

//       const vsMatch = caseTitle.match(
//         /^(.*?)\s+vs?\s+(.*?)\s+on/i
//       );

//       if (vsMatch) {
//         parties = `${vsMatch[1].trim()} vs ${vsMatch[2].trim()}`;
//       }
//     }

//     return {
//       caseTitle,
//       parties,
//       caseNumber,
//       assessmentYear,
//       judges,
//       hearingDate,
//       pronouncementDate,
//     };
//   };

//   const formatDate = (dateString: string) => {
//     try {
//       const date = new Date(dateString);

//       if (Number.isNaN(date.getTime())) {
//         return dateString;
//       }

//       return date.toLocaleDateString("en-US", {
//         year: "numeric",
//         month: "long",
//         day: "numeric",
//       });
//     } catch {
//       return dateString;
//     }
//   };

//   /*
//    * Clean judgment HTML for display.
//    * This is used only after the judgment has been unlocked.
//    */
//   const cleanHtmlContent = (htmlContent: string) => {
//     let cleaned = htmlContent
//       .replace(/&lt;/g, "<")
//       .replace(/&gt;/g, ">")
//       .replace(/&amp;/g, "&")
//       .replace(/&#x27;/g, "'")
//       .replace(/&quot;/g, '"');

//     cleaned = cleaned.replace(/<p>\s*<\/p>/g, "");

//     cleaned = cleaned.replace(
//       /<p/g,
//       '<p class="mb-4"'
//     );

//     cleaned = cleaned.replace(
//       /<h(\d)/g,
//       '<h$1 class="font-semibold text-gray-800 mb-3 mt-6"'
//     );

//     cleaned = cleaned.replace(
//       /<blockquote/g,
//       '<blockquote class="border-l-4 border-gray-300 pl-4 italic my-4"'
//     );

//     cleaned = cleaned.replace(
//       /<ul/g,
//       '<ul class="list-disc pl-5 my-4"'
//     );

//     cleaned = cleaned.replace(
//       /<ol/g,
//       '<ol class="list-decimal pl-5 my-4"'
//     );

//     cleaned = cleaned.replace(
//       /<li/g,
//       '<li class="mb-2"'
//     );

//     return cleaned;
//   };

//   /*
//    * Unlock full judgment.
//    *
//    * Public page does NOT fetch the full "doc".
//    * The document is fetched only after credit verification.
//    */
//   const handleUnlockJudgment = async () => {
//     if (judgmentUnlocked && caseData.data.doc) {
//       setShowFullJudgment(true);
//       return;
//     }

//     if (unlocking) {
//       return;
//     }

//     const requiredCredits =
//       creditCosts.DOCUMENT_VIEW || 2;

//     try {
//       setUnlocking(true);
//       setError(null);

//       /*
//        * Allow a case that was already paid/accessed
//        * from the dashboard or earlier in this session.
//        */
//       const caseId = tid.toString();
//       const viewedCasesKey = "viewed-cases";

//       let viewedCases: string[] = [];

//       try {
//         viewedCases = JSON.parse(
//           sessionStorage.getItem(viewedCasesKey) || "[]"
//         );
//       } catch {
//         viewedCases = [];
//       }

//       const fromDashboard = sessionStorage.getItem(
//         `case-${caseId}-accessed`
//       );

//       const alreadyViewed =
//         Boolean(fromDashboard) ||
//         viewedCases.includes(caseId);

//       if (alreadyViewed) {
//         if (fromDashboard) {
//           sessionStorage.removeItem(
//             `case-${caseId}-accessed`
//           );
//         }
//       } else {
//         if (!hasEnoughCredits(requiredCredits)) {
//           toast({
//             title: "Insufficient Credits",
//             description: `You need ${requiredCredits} credits to view the full judgment.`,
//             variant: "destructive",
//           });

//           router.push("/profile");
//           return;
//         }

//         const success = await spendCredits(
//           requiredCredits,
//           `Case Details Access: TID ${tid}`
//         );

//         if (!success) {
//           toast({
//             title: "Payment Failed",
//             description:
//               "Failed to process credits. Please try again.",
//             variant: "destructive",
//           });

//           return;
//         }

//         viewedCases.push(caseId);

//         sessionStorage.setItem(
//           viewedCasesKey,
//           JSON.stringify(viewedCases)
//         );

//         toast({
//           title: "Credits Deducted",
//           description: `${requiredCredits} credits deducted for case access.`,
//           variant: "default",
//         });
//       }

//       /*
//        * Only now request the full judgment.
//        */
//       const result = await getCaseDetail(tid);

//       if (!result.success) {
//         throw new Error(
//           result.error || "Failed to load full judgment"
//         );
//       }

//       setCaseData(result);
//       setJudgmentUnlocked(true);
//       setShowFullJudgment(true);
//       setActiveTab("judgment");
//     } catch (err) {
//       console.error(
//         "Error unlocking case judgment:",
//         err
//       );

//       const message =
//         err instanceof Error
//           ? err.message
//           : "Failed to load full judgment.";

//       setError(message);

//       toast({
//         title: "Error Loading Judgment",
//         description: message,
//         variant: "destructive",
//       });
//     } finally {
//       setUnlocking(false);
//     }
//   };

//   /*
//    * PDF download remains a 5-credit action.
//    */
//   const handleDownloadJudgmentPDF = async () => {
//     if (!caseData.data.doc) {
//       await handleUnlockJudgment();

//       return;
//     }

//     if (!hasEnoughCredits(5)) {
//       toast({
//         title: "Insufficient Credits",
//         description:
//           "You need 5 credits to download PDF. Please add more credits.",
//         variant: "destructive",
//       });

//       return;
//     }

//     try {
//       const success = await spendCredits(
//         5,
//         `PDF Download: ${caseData.data.title}`
//       );

//       if (!success) {
//         toast({
//           title: "Payment Failed",
//           description:
//             "Failed to process credit deduction for PDF download.",
//           variant: "destructive",
//         });

//         return;
//       }

//       toast({
//         title: "Credits Deducted",
//         description:
//           "5 credits deducted for PDF download.",
//       });

//       const prepareDocumentForPDF = (
//         htmlContent: string
//       ) => {
//         let textContent =
//           stripHtmlTags(htmlContent);

//         textContent = textContent
//           .replace(/\s+/g, " ")
//           .replace(/\.(?=\S)/g, ". ")
//           .replace(/,(?=\S)/g, ", ")
//           .replace(/;(?=\S)/g, "; ")
//           .replace(/:(?=\S)/g, ": ")
//           .replace(/\[\d+\]/g, (match) => ` ${match} `)
//           .replace(
//             /(\([a-z]\)|\d+\.)(?=\S)/g,
//             (match) => `\n${match} `
//           )
//           .replace(
//             /"([^"]*)"/g,
//             ' "$1" '
//           )
//           .replace(/\s{2,}/g, " ");

//         return textContent;
//       };

//       const textContent =
//         prepareDocumentForPDF(
//           caseData.data.doc
//         );

//       const extractedCaseInfo =
//         extractCaseInfo(
//           caseData.data.doc
//         );

//       const source =
//         caseData.data.docsource.toLowerCase();

//       const courtType = source.includes("supreme")
//         ? "SC"
//         : source.includes("high")
//         ? "HC"
//         : source.includes("itat")
//         ? "ITAT"
//         : "TRIB";

//       const year = new Date(
//         caseData.data.publishdate
//       ).getFullYear();

//       let caseName = "";

//       if (extractedCaseInfo.parties) {
//         const parties =
//           extractedCaseInfo.parties.split(" vs ");

//         if (parties.length >= 2) {
//           caseName = `${parties[0]
//             .split(" ")[0]}_v_${parties[1]
//             .split(" ")[0]}`;
//         } else {
//           caseName =
//             extractedCaseInfo.parties
//               .substring(0, 20)
//               .replace(/\s+/g, "_");
//         }
//       } else {
//         caseName = caseData.data.title
//           .replace(/[^\w\s]/gi, "")
//           .replace(/\s+/g, "_")
//           .substring(0, 30);
//       }

//       const fileName =
//         `${courtType}_${year}_${caseName}.pdf`;

//       const blob = await pdf(
//         <JudgmentPDF
//           title={caseData.data.title}
//           caseNumber={
//             extractedCaseInfo.caseNumber || ""
//           }
//           date={formatDate(
//             caseData.data.publishdate
//           )}
//           content={textContent}
//         />
//       ).toBlob();

//       const url =
//         URL.createObjectURL(blob);

//       const link =
//         document.createElement("a");

//       link.href = url;
//       link.setAttribute(
//         "download",
//         fileName
//       );

//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       setTimeout(() => {
//         URL.revokeObjectURL(url);
//       }, 100);
//     } catch (err) {
//       console.error(
//         "Error generating PDF:",
//         err
//       );

//       toast({
//         title: "PDF Error",
//         description:
//           "Failed to generate PDF.",
//         variant: "destructive",
//       });
//     }
//   };

//   /*
//    * Public page does not contain the full judgment.
//    * Therefore caseInfo is based only on public data until unlocked.
//    */
//   const caseInfo: CaseInfo = caseData.data.doc
//     ? extractCaseInfo(caseData.data.doc)
//     : {
//         caseTitle: caseData.data.title,
//         parties: "",
//         caseNumber: "",
//         assessmentYear: new Date(
//           caseData.data.publishdate
//         ).getFullYear().toString(),
//         judges: "",
//         hearingDate: "",
//         pronouncementDate: "",
//       };

//   const cleanedContent =
//     judgmentUnlocked && caseData.data.doc
//       ? cleanHtmlContent(caseData.data.doc)
//       : "";

//   const handleTabChange = (tabId: string) => {
//     setActiveTab(tabId);

//     if (
//       tabId === "judgment" &&
//       !judgmentUnlocked
//     ) {
//       setShowFullJudgment(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
//       {/* Header */}
//       <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="mb-4">
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => router.back()}
//               className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//             >
//               <ArrowLeft className="mr-1 h-4 w-4" />
//               Back to Results
//             </Button>
//           </div>

//           <div className="flex items-start justify-between gap-6">
//             <div className="flex-1">
//               <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
//                 {caseData.data.title}
//               </h1>

//               <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
//                 <span className="flex items-center">
//                   <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-2" />
//                   TID: {caseData.data.tid}
//                 </span>

//                 <span className="flex items-center">
//                   <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mr-2" />
//                   Published:{" "}
//                   {formatDate(
//                     caseData.data.publishdate
//                   )}
//                 </span>

//                 <span className="flex items-center">
//                   <span className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-2" />
//                   Source: {caseData.data.docsource}
//                 </span>
//               </div>
//             </div>

//             <div className="flex flex-col items-end space-y-2">
//               {caseData.data.divtype && (
//                 <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
//                   {caseData.data.divtype}
//                 </div>
//               )}

//               {caseData.data.courtcopy && (
//                 <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
//                   Court Copy
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div className="text-center">
//               <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
//                 {caseData.data.numcites}
//               </div>
//               <div className="text-sm text-gray-600 dark:text-gray-400">
//                 Citations
//               </div>
//             </div>

//             <div className="text-center">
//               <div className="text-2xl font-bold text-green-600 dark:text-green-400">
//                 {caseData.data.numcitedby}
//               </div>
//               <div className="text-sm text-gray-600 dark:text-gray-400">
//                 Cited By
//               </div>
//             </div>

//             <div className="text-center">
//               <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
//                 {new Date(
//                   caseData.data.publishdate
//                 )
//                   .getFullYear()
//                   .toString()}
//               </div>

//               <div className="text-sm text-gray-600 dark:text-gray-400">
//                 Year
//               </div>
//             </div>

//             <div className="text-center">
//               <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
//                 {caseInfo.caseNumber || "N/A"}
//               </div>

//               <div className="text-sm text-gray-600 dark:text-gray-400">
//                 Case Number
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <nav className="flex space-x-8">
//             {[
//               {
//                 id: "overview",
//                 label: "Overview",
//               },
//               {
//                 id: "details",
//                 label: "Case Details",
//               },
//               {
//                 id: "judgment",
//                 label: "Full Judgment",
//               },
//             ].map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() =>
//                   handleTabChange(tab.id)
//                 }
//                 className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
//                   activeTab === tab.id
//                     ? "border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400"
//                     : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </nav>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* OVERVIEW */}
//         {activeTab === "overview" && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {/* Case Information */}
//               <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                   Case Information
//                 </h3>

//                 <div className="space-y-3">
//                   <div>
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Case Title:
//                     </span>

//                     <p className="text-sm text-gray-900 dark:text-gray-100">
//                       {caseData.data.title}
//                     </p>
//                   </div>

//                   <div>
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Parties:
//                     </span>

//                     <p className="text-sm text-gray-900 dark:text-gray-100">
//                       {caseInfo.parties ||
//                         "Available after judgment access"}
//                     </p>
//                   </div>

//                   <div>
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Year:
//                     </span>

//                     <p className="text-sm text-gray-900 dark:text-gray-100">
//                       {new Date(
//                         caseData.data.publishdate
//                       )
//                         .getFullYear()
//                         .toString()}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Dates */}
//               <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                   Important Dates
//                 </h3>

//                 <div className="space-y-3">
//                   <div>
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Published:
//                     </span>

//                     <p className="text-sm text-gray-900 dark:text-gray-100">
//                       {formatDate(
//                         caseData.data.publishdate
//                       )}
//                     </p>
//                   </div>

//                   <div>
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Hearing Date:
//                     </span>

//                     <p className="text-sm text-gray-900 dark:text-gray-100">
//                       {caseInfo.hearingDate ||
//                         "Available after judgment access"}
//                     </p>
//                   </div>

//                   <div>
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Pronouncement:
//                     </span>

//                     <p className="text-sm text-gray-900 dark:text-gray-100">
//                       {caseInfo.pronouncementDate ||
//                         "Available after judgment access"}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Citation Metrics */}
//               <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                   Citation Metrics
//                 </h3>

//                 <div className="space-y-3">
//                   <div className="flex justify-between">
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Total Citations:
//                     </span>

//                     <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
//                       {caseData.data.numcites}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Cited By Others:
//                     </span>

//                     <span className="text-sm font-bold text-green-600 dark:text-green-400">
//                       {caseData.data.numcitedby}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                       Court Copy:
//                     </span>

//                     <span
//                       className={`text-sm font-bold ${
//                         caseData.data.courtcopy
//                           ? "text-green-600 dark:text-green-400"
//                           : "text-gray-400 dark:text-gray-500"
//                       }`}
//                     >
//                       {caseData.data.courtcopy
//                         ? "Yes"
//                         : "No"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Source */}
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                 Source & Classification
//               </h3>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                     Document Source:
//                   </span>

//                   <p className="text-sm text-gray-900 dark:text-gray-100 mt-1">
//                     {caseData.data.docsource}
//                   </p>
//                 </div>

//                 <div>
//                   <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                     Document Type:
//                   </span>

//                   <p className="text-sm text-gray-900 dark:text-gray-100 mt-1 capitalize">
//                     {caseData.data.divtype ||
//                       "Legal Case"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Public case information */}
//             {publicCase.headline && (
//               <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                   Case Reference
//                 </h3>

//                 <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
//                   {publicCase.headline.replace(
//                     /<[^>]*>/g,
//                     " "
//                   )}
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {/* DETAILS */}
//         {activeTab === "details" && (
//           <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
//             <div className="p-6">
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                 Case Details Summary
//               </h3>

//               <div className="prose max-w-none">
//                 <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
//                   <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
//                     Case Title:
//                   </h4>

//                   <p className="text-gray-700 dark:text-gray-300">
//                     {caseData.data.title}
//                   </p>
//                 </div>

//                 {caseInfo.parties && (
//                   <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg mt-4 border border-blue-200 dark:border-blue-700">
//                     <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
//                       Parties Involved:
//                     </h4>

//                     <p className="text-gray-700 dark:text-gray-300">
//                       {caseInfo.parties}
//                     </p>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
//                   <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border border-green-200 dark:border-green-700">
//                     <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
//                       Publication Year:
//                     </h4>

//                     <p className="text-gray-700 dark:text-gray-300">
//                       {new Date(
//                         caseData.data.publishdate
//                       )
//                         .getFullYear()
//                         .toString()}
//                     </p>
//                   </div>

//                   {caseInfo.caseNumber && (
//                     <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
//                       <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
//                         Case Number:
//                       </h4>

//                       <p className="text-gray-700 dark:text-gray-300">
//                         {caseInfo.caseNumber}
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {!judgmentUnlocked && (
//                   <div className="mt-6 p-5 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
//                     <p className="text-sm text-gray-700 dark:text-gray-300">
//                       Detailed judgment information is
//                       available after accessing the full
//                       judgment.
//                     </p>

//                     <Button
//                       onClick={handleUnlockJudgment}
//                       disabled={unlocking}
//                       className="mt-4"
//                     >
//                       {unlocking ? (
//                         <>
//                           <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                           Unlocking...
//                         </>
//                       ) : (
//                         <>
//                           <Lock className="mr-2 h-4 w-4" />
//                           Access Full Judgment
//                         </>
//                       )}
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* JUDGMENT */}
//         {activeTab === "judgment" && (
//           <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
//             <div className="p-6">
//               {!judgmentUnlocked ? (
//                 <div className="py-12 text-center">
//                   <Lock className="h-12 w-12 mx-auto mb-4 text-gray-400" />

//                   <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
//                     Full Judgment is Protected
//                   </h3>

//                   <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto mb-6">
//                     The complete judgment text is
//                     available after case access. Your
//                     existing credit system will be used
//                     for access.
//                   </p>

//                   <Button
//                     onClick={handleUnlockJudgment}
//                     disabled={unlocking}
//                   >
//                     {unlocking ? (
//                       <>
//                         <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                         Unlocking Judgment...
//                       </>
//                     ) : (
//                       <>
//                         <Lock className="mr-2 h-4 w-4" />
//                         Access Full Judgment
//                       </>
//                     )}
//                   </Button>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex justify-between items-center mb-6 gap-4">
//                     <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
//                       Full Judgment Text
//                     </h3>

//                     <Button
//                       onClick={
//                         handleDownloadJudgmentPDF
//                       }
//                       className="ml-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
//                     >
//                       Download PDF
//                     </Button>
//                   </div>

//                   <div className="mb-6 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
//                     <h4 className="font-medium text-gray-700 dark:text-gray-200 mb-2">
//                       Case Information
//                     </h4>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//                       <div>
//                         <span className="font-medium text-gray-600 dark:text-gray-300">
//                           Title:
//                         </span>

//                         <span className="text-gray-900 dark:text-gray-100 ml-1">
//                           {caseData.data.title}
//                         </span>
//                       </div>

//                       <div>
//                         <span className="font-medium text-gray-600 dark:text-gray-300">
//                           Date:
//                         </span>

//                         <span className="text-gray-900 dark:text-gray-100 ml-1">
//                           {formatDate(
//                             caseData.data.publishdate
//                           )}
//                         </span>
//                       </div>

//                       <div>
//                         <span className="font-medium text-gray-600 dark:text-gray-300">
//                           Source:
//                         </span>

//                         <span className="text-gray-900 dark:text-gray-100 ml-1">
//                           {caseData.data.docsource}
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="border-t border-gray-200 dark:border-gray-600 pt-6">
//                     <div
//                       className="prose prose-headings:font-semibold prose-headings:text-gray-800 dark:prose-headings:text-gray-200 prose-p:text-justify prose-p:my-4 max-w-none text-sm leading-relaxed text-gray-900 dark:text-gray-100"
//                       style={{
//                         fontFamily:
//                           "Georgia, serif",
//                         lineHeight: "1.8",
//                         maxHeight: showFullJudgment
//                           ? "none"
//                           : "500px",
//                         overflow: "hidden",
//                         position: "relative",
//                       }}
//                     >
//                       <div
//                         dangerouslySetInnerHTML={{
//                           __html: cleanedContent,
//                         }}
//                       />

//                       {!showFullJudgment && (
//                         <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-gray-800 to-transparent pointer-events-none" />
//                       )}
//                     </div>

//                     <div className="mt-4 text-center">
//                       <Button
//                         variant="outline"
//                         onClick={() =>
//                           setShowFullJudgment(
//                             !showFullJudgment
//                           )
//                         }
//                         className="mx-auto flex items-center gap-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
//                       >
//                         {showFullJudgment ? (
//                           <>
//                             <ChevronUp className="h-4 w-4" />
//                             Show Less
//                           </>
//                         ) : (
//                           <>
//                             <ChevronDown className="h-4 w-4" />
//                             Show Full Judgment
//                           </>
//                         )}
//                       </Button>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Loader2,
  Lock,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getCaseDetail } from "../actions";
import { useCreditService } from "@/services/credit-service";
import { useAuth } from "@/components/auth-provider";
import { toast } from "@/hooks/use-toast";
import { pdf } from "@react-pdf/renderer";
import JudgmentPDF from "@/components/pdf/JudgementPDF";

interface PublicCase {
  tid: number;
  title: string;
  publishdate: string;
  docsource: string;
  numcites: number;
  numcitedby: number;
  divtype: string;
  courtcopy: boolean;
  headline: string;
}

interface CaseData {
  success: boolean;
  data: {
    tid: number;
    publishdate: string;
    title: string;
    doc: string;
    numcites: number;
    numcitedby: number;
    docsource: string;
    citetid: number;
    divtype: string;
    courtcopy: boolean;
    query_alert: any;
    agreement: boolean;
  };
  error?: string;
}

interface CaseInfo {
  caseTitle: string;
  parties: string;
  caseNumber: string;
  assessmentYear: string;
  judges: string;
  hearingDate: string;
  pronouncementDate: string;
}

export default function CasePage({
  publicCase,
}: {
  publicCase: PublicCase;
}) {
  const router = useRouter();

  const [caseData, setCaseData] = useState<CaseData>({
    success: true,
    data: {
      tid: publicCase.tid,
      publishdate: publicCase.publishdate,
      title: publicCase.title,
      doc: "",
      numcites: publicCase.numcites,
      numcitedby: publicCase.numcitedby,
      docsource: publicCase.docsource,
      citetid: 0,
      divtype: publicCase.divtype,
      courtcopy: publicCase.courtcopy,
      query_alert: null,
      agreement: false,
    },
  });

  const [unlocking, setUnlocking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showFullJudgment, setShowFullJudgment] = useState(false);
  const [judgmentUnlocked, setJudgmentUnlocked] = useState(false);

  const { isAuthenticated } = useAuth();

  const {
    spendCredits,
    hasEnoughCredits,
    creditCosts,
  } = useCreditService();

  const tid = publicCase.tid;

  /*
   * Convert HTML judgment content to readable plain text.
   * Used only for PDF generation.
   */
  const stripHtmlTags = (html: string) => {
    let text = html
      .replace(/<p[^>]*>/gi, "")
      .replace(/<\/p>/gi, "\n\n")
      .replace(/<h1[^>]*>/gi, "\n\n")
      .replace(/<\/h1>/gi, "\n\n")
      .replace(/<h2[^>]*>/gi, "\n\n")
      .replace(/<\/h2>/gi, "\n\n")
      .replace(/<h3[^>]*>/gi, "\n\n")
      .replace(/<\/h3>/gi, "\n\n")
      .replace(/<h[4-6][^>]*>/gi, "\n")
      .replace(/<\/h[4-6]>/gi, "\n")
      .replace(/<ul[^>]*>|<ol[^>]*>/gi, "\n")
      .replace(/<\/ul>|<\/ol>/gi, "\n")
      .replace(/<li[^>]*>/gi, "\n   • ")
      .replace(/<\/li>/gi, "")
      .replace(/<tr[^>]*>/gi, "\n")
      .replace(/<td[^>]*>/gi, "\t")
      .replace(/<\/td>|<\/tr>/gi, "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<div[^>]*>/gi, "")
      .replace(/<\/div>/gi, "\n")
      .replace(
        /<blockquote[^>]*>/gi,
        '\n\n"'
      )
      .replace(
        /<\/blockquote>/gi,
        '"\n\n'
      )
      .replace(
        /<b[^>]*>|<strong[^>]*>/gi,
        ""
      )
      .replace(
        /<\/b>|<\/strong>/gi,
        ""
      )
      .replace(
        /<i[^>]*>|<em[^>]*>/gi,
        ""
      )
      .replace(
        /<\/i>|<\/em>/gi,
        "");

    text = text.replace(/<[^>]*>?/gm, "");

    text = text
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&rsquo;|&#39;/g, "'")
      .replace(/&lsquo;/g, "'")
      .replace(/&ldquo;|&rdquo;/g, '"')
      .replace(/&ndash;/g, "–")
      .replace(/&mdash;/g, "—")
      .replace(/&sect;/g, "§")
      .replace(/&para;/g, "¶")
      .replace(/&reg;/g, "®")
      .replace(/&copy;/g, "©")
      .replace(/&trade;/g, "™");

    text = text
      .replace(
        /(\d+)\.(\d+)\.(\d+)/g,
        "$1.$2.$3 "
      )
      .replace(
        /(\d+)\.(\d+)/g,
        "$1.$2 "
      )
      .replace(
        /(\d+)\./g,
        "\n$1. "
      )
      .replace(
        /\(([ivx]+)\)/gi,
        "($1) "
      )
      .replace(
        /\(([a-z])\)/g,
        "($1) "
      )
      .replace(/\n{3,}/g, "\n\n")
      .replace(/\s{2,}/g, " ")
      .trim();

    return text;
  };

  /*
   * Extract information from the full judgment.
   * Runs only after the judgment has been fetched.
   */
  const extractCaseInfo = (
    htmlContent: string
  ): CaseInfo => {
    const parser = new DOMParser();

    const doc = parser.parseFromString(
      htmlContent,
      "text/html"
    );

    const titleElement =
      doc.querySelector(".doc_title");

    const preElements =
      doc.querySelectorAll("pre");

    const caseTitle =
      titleElement?.textContent || "";

    let parties = "";
    let caseNumber = "";
    let assessmentYear = "";
    let judges = "";
    let hearingDate = "";
    let pronouncementDate = "";

    if (preElements.length > 0) {
      const firstPre =
        preElements[0].textContent || "";

      const itaMatch =
        firstPre.match(
          /ITA No[.\s]*(\d+\/[A-Z]+\/\d+)/i
        );

      if (itaMatch) {
        caseNumber = itaMatch[1];
      }

      const ayMatch =
        firstPre.match(
          /Assessment Years?\s*:\s*(\d{4}-\d{2})/i
        );

      if (ayMatch) {
        assessmentYear = ayMatch[1];
      }

      const hearingMatch =
        firstPre.match(
          /Date of Hearing\s*:\s*([0-9\/]+)/i
        );

      if (hearingMatch) {
        hearingDate = hearingMatch[1];
      }

      const pronouncementMatch =
        firstPre.match(
          /Date of Pronouncement\s*:\s*([0-9\/]+)/i
        );

      if (pronouncementMatch) {
        pronouncementDate =
          pronouncementMatch[1];
      }

      const vsMatch =
        caseTitle.match(
          /^(.*?)\s+vs?\s+(.*?)\s+on/i
        );

      if (vsMatch) {
        parties =
          `${vsMatch[1].trim()} vs ${vsMatch[2].trim()}`;
      }
    }

    return {
      caseTitle,
      parties,
      caseNumber,
      assessmentYear,
      judges,
      hearingDate,
      pronouncementDate,
    };
  };

  const formatDate = (
    dateString: string
  ) => {
    try {
      const date = new Date(dateString);

      if (
        Number.isNaN(date.getTime())
      ) {
        return dateString;
      }

      return date.toLocaleDateString(
        "en-US",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        }
      );
    } catch {
      return dateString;
    }
  };

  /*
   * Clean judgment HTML for display.
   * Runs only after judgment has been unlocked.
   */
  const cleanHtmlContent = (
    htmlContent: string
  ) => {
    let cleaned =
      htmlContent
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/&#x27;/g, "'")
        .replace(/&quot;/g, '"');

    cleaned =
      cleaned.replace(
        /<p>\s*<\/p>/g,
        ""
      );

    cleaned =
      cleaned.replace(
        /<p/g,
        '<p class="mb-4"'
      );

    cleaned =
      cleaned.replace(
        /<h(\d)/g,
        '<h$1 class="font-semibold text-gray-800 mb-3 mt-6"'
      );

    cleaned =
      cleaned.replace(
        /<blockquote/g,
        '<blockquote class="border-l-4 border-gray-300 pl-4 italic my-4"'
      );

    cleaned =
      cleaned.replace(
        /<ul/g,
        '<ul class="list-disc pl-5 my-4"'
      );

    cleaned =
      cleaned.replace(
        /<ol/g,
        '<ol class="list-decimal pl-5 my-4"'
      );

    cleaned =
      cleaned.replace(
        /<li/g,
        '<li class="mb-2"'
      );

    return cleaned;
  };

  /*
   * ==========================================================
   * UNLOCK FULL JUDGMENT
   * ==========================================================
   *
   * IMPORTANT ORDER:
   *
   * 1. Authentication check
   * 2. Check existing access
   * 3. Check credits
   * 4. FETCH FULL JUDGMENT
   * 5. Verify "doc" exists
   * 6. Deduct 2 credits
   * 7. Unlock judgment
   *
   * This prevents credits being lost when the API fails.
   */
  const handleUnlockJudgment =
    async () => {
      if (
        judgmentUnlocked &&
        caseData.data.doc
      ) {
        setShowFullJudgment(true);
        setActiveTab("judgment");
        return;
      }

      if (unlocking) {
        return;
      }

      const requiredCredits =
        creditCosts.DOCUMENT_VIEW || 2;

      try {
        setUnlocking(true);
        setError(null);

        // ----------------------------------------------------
        // 1. Authentication check
        // ----------------------------------------------------

        if (!isAuthenticated) {
          toast({
            title: "Sign In Required",
            description:
              "Please sign in to access the full judgment.",
            variant: "destructive",
          });

          router.push("/auth/signin");
          return;
        }

        // ----------------------------------------------------
        // 2. Check session access
        // ----------------------------------------------------

        const caseId =
          tid.toString();

        const viewedCasesKey =
          "viewed-cases";

        let viewedCases: string[] =
          [];

        try {
          const stored =
            sessionStorage.getItem(
              viewedCasesKey
            );

          viewedCases = stored
            ? JSON.parse(stored)
            : [];

          if (
            !Array.isArray(
              viewedCases
            )
          ) {
            viewedCases = [];
          }
        } catch {
          viewedCases = [];
        }

        const fromDashboard =
          sessionStorage.getItem(
            `case-${caseId}-accessed`
          );

        const alreadyViewed =
          Boolean(fromDashboard) ||
          viewedCases.includes(
            caseId
          );

        // ----------------------------------------------------
        // 3. If already accessed, fetch document without
        //    charging again.
        // ----------------------------------------------------

        if (alreadyViewed) {
          const result =
            await getCaseDetail(
              tid
            );

          if (!result.success) {
            throw new Error(
              result.error ||
                "Failed to load full judgment"
            );
          }

          if (
            !result.data.doc ||
            typeof result.data.doc !==
              "string" ||
            result.data.doc.trim()
              .length === 0
          ) {
            throw new Error(
              "Full judgment document is not available."
            );
          }

          setCaseData(result);
          setJudgmentUnlocked(
            true
          );
          setShowFullJudgment(
            true
          );
          setActiveTab(
            "judgment"
          );

          if (fromDashboard) {
            sessionStorage.removeItem(
              `case-${caseId}-accessed`
            );
          }

          return;
        }

        // ----------------------------------------------------
        // 4. Check credits BEFORE charging
        // ----------------------------------------------------

        if (
          !hasEnoughCredits(
            requiredCredits
          )
        ) {
          toast({
            title:
              "Insufficient Credits",
            description:
              `You need ${requiredCredits} credits to view the full judgment.`,
            variant:
              "destructive",
          });

          router.push(
            "/profile"
          );

          return;
        }

        // ----------------------------------------------------
        // 5. FETCH FULL JUDGMENT FIRST
        // ----------------------------------------------------
        // NO credits are deducted here.
        // ----------------------------------------------------

        const result =
          await getCaseDetail(
            tid
          );

        if (!result.success) {
          throw new Error(
            result.error ||
              "Failed to load full judgment"
          );
        }

        // ----------------------------------------------------
        // 6. Verify actual document
        // ----------------------------------------------------

        if (
          !result.data ||
          !result.data.doc ||
          typeof result.data.doc !==
            "string" ||
          result.data.doc.trim()
            .length === 0
        ) {
          throw new Error(
            "Full judgment document is not available."
          );
        }

        // ----------------------------------------------------
        // 7. ONLY AFTER SUCCESSFUL FETCH:
        //    Deduct 2 credits
        // ----------------------------------------------------

        const success =
          await spendCredits(
            requiredCredits,
            `Case Details Access: TID ${tid}`
          );

        if (!success) {
          throw new Error(
            "Failed to process credits. No judgment access was granted."
          );
        }

        // ----------------------------------------------------
        // 8. Save case as viewed
        // ----------------------------------------------------

        const updatedViewedCases =
          viewedCases.includes(
            caseId
          )
            ? viewedCases
            : [
                ...viewedCases,
                caseId,
              ];

        sessionStorage.setItem(
          viewedCasesKey,
          JSON.stringify(
            updatedViewedCases
          )
        );

        // ----------------------------------------------------
        // 9. Save full case data
        // ----------------------------------------------------

        setCaseData(result);

        // ----------------------------------------------------
        // 10. Unlock judgment
        // ----------------------------------------------------

        setJudgmentUnlocked(
          true
        );

        setShowFullJudgment(
          true
        );

        setActiveTab(
          "judgment"
        );

        toast({
          title:
            "Judgment Unlocked",
          description:
            `Full judgment accessed successfully. ${requiredCredits} credits deducted.`,
          variant: "default",
        });
      } catch (err) {
        console.error(
          "Error unlocking case judgment:",
          err
        );

        const message =
          err instanceof Error
            ? err.message
            : "Failed to load full judgment.";

        setError(message);

        toast({
          title:
            "Error Loading Judgment",
          description:
            message,
          variant:
            "destructive",
        });
      } finally {
        setUnlocking(false);
      }
    };

  /*
   * ==========================================================
   * PDF DOWNLOAD
   * ==========================================================
   *
   * PDF cost = 5 credits.
   *
   * The PDF is generated first.
   * Credits are deducted only after successful PDF creation.
   */
  const handleDownloadJudgmentPDF =
    async () => {
      try {
        // ----------------------------------------------------
        // If judgment is not loaded, unlock it first.
        // ----------------------------------------------------

        if (
          !caseData.data.doc
        ) {
          await handleUnlockJudgment();
          return;
        }

        // ----------------------------------------------------
        // PDF credit cost
        // ----------------------------------------------------

        const pdfCredits = 5;

        if (
          !hasEnoughCredits(
            pdfCredits
          )
        ) {
          toast({
            title:
              "Insufficient Credits",
            description:
              "You need 5 credits to download PDF. Please add more credits.",
            variant:
              "destructive",
          });

          return;
        }

        // ----------------------------------------------------
        // Prepare document for PDF
        // ----------------------------------------------------

        const prepareDocumentForPDF =
          (
            htmlContent: string
          ) => {
            let textContent =
              stripHtmlTags(
                htmlContent
              );

            textContent =
              textContent
                .replace(
                  /\s+/g,
                  " "
                )
                .replace(
                  /\.(?=\S)/g,
                  ". "
                )
                .replace(
                  /,(?=\S)/g,
                  ", "
                )
                .replace(
                  /;(?=\S)/g,
                  "; "
                )
                .replace(
                  /:(?=\S)/g,
                  ": "
                )
                .replace(
                  /\[\d+\]/g,
                  (match) =>
                    ` ${match} `
                )
                .replace(
                  /(\([a-z]\)|\d+\.)(?=\S)/g,
                  (match) =>
                    `\n${match} `
                )
                .replace(
                  /"([^"]*)"/g,
                  ' "$1" '
                )
                .replace(
                  /\s{2,}/g,
                  " "
                );

            return textContent;
          };

        const textContent =
          prepareDocumentForPDF(
            caseData.data.doc
          );

        const extractedCaseInfo =
          extractCaseInfo(
            caseData.data.doc
          );

        const source =
          (
            caseData.data
              .docsource || ""
          ).toLowerCase();

        const courtType =
          source.includes(
            "supreme"
          )
            ? "SC"
            : source.includes(
                "high"
              )
            ? "HC"
            : source.includes(
                "itat"
              )
            ? "ITAT"
            : "TRIB";

        const parsedYear =
          new Date(
            caseData.data
              .publishdate
          ).getFullYear();

        const year =
          Number.isNaN(
            parsedYear
          )
            ? new Date().getFullYear()
            : parsedYear;

        let caseName = "";

        if (
          extractedCaseInfo.parties
        ) {
          const parties =
            extractedCaseInfo.parties.split(
              " vs "
            );

          if (
            parties.length >= 2
          ) {
            caseName =
              `${parties[0]
                .split(" ")[0]}_v_${parties[1]
                .split(" ")[0]}`;
          } else {
            caseName =
              extractedCaseInfo
                .parties
                .substring(
                  0,
                  20
                )
                .replace(
                  /\s+/g,
                  "_"
                );
          }
        } else {
          caseName =
            caseData.data.title
              .replace(
                /[^\w\s]/gi,
                ""
              )
              .replace(
                /\s+/g,
                "_"
              )
              .substring(
                0,
                30
              );
        }

        const fileName =
          `${courtType}_${year}_${caseName}.pdf`;

        // ----------------------------------------------------
        // Generate PDF FIRST
        // ----------------------------------------------------

        const blob =
          await pdf(
            <JudgmentPDF
              title={
                caseData.data
                  .title
              }
              caseNumber={
                extractedCaseInfo
                  .caseNumber ||
                ""
              }
              date={formatDate(
                caseData.data
                  .publishdate
              )}
              content={
                textContent
              }
            />
          ).toBlob();

        // ----------------------------------------------------
        // Verify PDF blob
        // ----------------------------------------------------

        if (
          !blob ||
          blob.size <= 0
        ) {
          throw new Error(
            "PDF generation failed."
          );
        }

        // ----------------------------------------------------
        // Deduct 5 credits ONLY after PDF is ready
        // ----------------------------------------------------

        const success =
          await spendCredits(
            pdfCredits,
            `PDF Download: ${caseData.data.title}`
          );

        if (!success) {
          throw new Error(
            "Failed to process credits for PDF download."
          );
        }

        // ----------------------------------------------------
        // Download PDF
        // ----------------------------------------------------

        const url =
          URL.createObjectURL(
            blob
          );

        const link =
          document.createElement(
            "a"
          );

        link.href = url;

        link.setAttribute(
          "download",
          fileName
        );

        document.body.appendChild(
          link
        );

        link.click();

        document.body.removeChild(
          link
        );

        setTimeout(() => {
          URL.revokeObjectURL(
            url
          );
        }, 100);

        toast({
          title:
            "PDF Downloaded",
          description:
            "5 credits deducted for PDF download.",
          variant:
            "default",
        });
      } catch (err) {
        console.error(
          "Error generating PDF:",
          err
        );

        toast({
          title:
            "PDF Error",
          description:
            err instanceof Error
              ? err.message
              : "Failed to generate PDF.",
          variant:
            "destructive",
        });
      }
    };

  /*
   * Public page does not contain the full judgment.
   * Therefore caseInfo is based only on public data until
   * the judgment is unlocked.
   */
  const caseInfo: CaseInfo =
    caseData.data.doc
      ? extractCaseInfo(
          caseData.data.doc
        )
      : {
          caseTitle:
            caseData.data.title,

          parties: "",

          caseNumber: "",

          assessmentYear:
            new Date(
              caseData.data
                .publishdate
            )
              .getFullYear()
              .toString(),

          judges: "",

          hearingDate: "",

          pronouncementDate: "",
        };

  const cleanedContent =
    judgmentUnlocked &&
    caseData.data.doc
      ? cleanHtmlContent(
          caseData.data.doc
        )
      : "";

  const handleTabChange = (
    tabId: string
  ) => {
    setActiveTab(tabId);

    if (
      tabId === "judgment" &&
      !judgmentUnlocked
    ) {
      setShowFullJudgment(
        false
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                router.back()
              }
              className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Back to Results
            </Button>
          </div>

          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {caseData.data.title}
              </h1>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-2" />
                  TID:{" "}
                  {caseData.data.tid}
                </span>

                <span className="flex items-center">
                  <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mr-2" />
                  Published:{" "}
                  {formatDate(
                    caseData.data
                      .publishdate
                  )}
                </span>

                <span className="flex items-center">
                  <span className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-2" />
                  Source:{" "}
                  {caseData.data
                    .docsource}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-2">
              {caseData.data
                .divtype && (
                <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                  {
                    caseData.data
                      .divtype
                  }
                </div>
              )}

              {caseData.data
                .courtcopy && (
                <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                  Court Copy
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {
                  caseData.data
                    .numcites
                }
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400">
                Citations
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {
                  caseData.data
                    .numcitedby
                }
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400">
                Cited By
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {new Date(
                  caseData.data
                    .publishdate
                )
                  .getFullYear()
                  .toString()}
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400">
                Year
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {
                  caseInfo.caseNumber ||
                  "N/A"
                }
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400">
                Case Number
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              {
                id: "overview",
                label: "Overview",
              },
              {
                id: "details",
                label: "Case Details",
              },
              {
                id: "judgment",
                label: "Full Judgment",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() =>
                  handleTabChange(
                    tab.id
                  )
                }
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab ===
                  tab.id
                    ? "border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* OVERVIEW */}
        {activeTab ===
          "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* Case Information */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Case Information
                </h3>

                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Case Title:
                    </span>

                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {
                        caseData.data
                          .title
                      }
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Parties:
                    </span>

                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {caseInfo.parties ||
                        "Available after judgment access"}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Year:
                    </span>

                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {new Date(
                        caseData.data
                          .publishdate
                      )
                        .getFullYear()
                        .toString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Important Dates
                </h3>

                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Published:
                    </span>

                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {formatDate(
                        caseData.data
                          .publishdate
                      )}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Hearing Date:
                    </span>

                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {caseInfo.hearingDate ||
                        "Available after judgment access"}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Pronouncement:
                    </span>

                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {caseInfo.pronouncementDate ||
                        "Available after judgment access"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Citation Metrics */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Citation Metrics
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Total Citations:
                    </span>

                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                      {
                        caseData.data
                          .numcites
                      }
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Cited By Others:
                    </span>

                    <span className="text-sm font-bold text-green-600 dark:text-green-400">
                      {
                        caseData.data
                          .numcitedby
                      }
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Court Copy:
                    </span>

                    <span
                      className={`text-sm font-bold ${
                        caseData.data
                          .courtcopy
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-400 dark:text-gray-500"
                      }`}
                    >
                      {caseData.data
                        .courtcopy
                        ? "Yes"
                        : "No"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Source */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Source & Classification
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Document Source:
                  </span>

                  <p className="text-sm text-gray-900 dark:text-gray-100 mt-1">
                    {
                      caseData.data
                        .docsource
                    }
                  </p>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Document Type:
                  </span>

                  <p className="text-sm text-gray-900 dark:text-gray-100 mt-1 capitalize">
                    {
                      caseData.data
                        .divtype ||
                      "Legal Case"
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Public case information */}
            {publicCase.headline && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Case Reference
                </h3>

                <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
                  {publicCase.headline.replace(
                    /<[^>]*>/g,
                    " "
                  )}
                </p>
              </div>
            )}
          </div>
        )}

        {/* DETAILS */}
        {activeTab ===
          "details" && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Case Details Summary
              </h3>

              <div className="prose max-w-none">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                    Case Title:
                  </h4>

                  <p className="text-gray-700 dark:text-gray-300">
                    {
                      caseData.data
                        .title
                    }
                  </p>
                </div>

                {caseInfo.parties && (
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg mt-4 border border-blue-200 dark:border-blue-700">
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                      Parties Involved:
                    </h4>

                    <p className="text-gray-700 dark:text-gray-300">
                      {
                        caseInfo.parties
                      }
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border border-green-200 dark:border-green-700">
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                      Publication Year:
                    </h4>

                    <p className="text-gray-700 dark:text-gray-300">
                      {new Date(
                        caseData.data
                          .publishdate
                      )
                        .getFullYear()
                        .toString()}
                    </p>
                  </div>

                  {caseInfo.caseNumber && (
                    <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                        Case Number:
                      </h4>

                      <p className="text-gray-700 dark:text-gray-300">
                        {
                          caseInfo.caseNumber
                        }
                      </p>
                    </div>
                  )}
                </div>

                {!judgmentUnlocked && (
                  <div className="mt-6 p-5 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Detailed judgment information is
                      available after accessing the full
                      judgment.
                    </p>

                    <Button
                      onClick={
                        handleUnlockJudgment
                      }
                      disabled={
                        unlocking
                      }
                      className="mt-4"
                    >
                      {unlocking ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Unlocking...
                        </>
                      ) : (
                        <>
                          <Lock className="mr-2 h-4 w-4" />
                          Access Full Judgment
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* JUDGMENT */}
        {activeTab ===
          "judgment" && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              {!judgmentUnlocked ? (
                <div className="py-12 text-center">
                  <Lock className="h-12 w-12 mx-auto mb-4 text-gray-400" />

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Full Judgment is Protected
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto mb-6">
                    The complete judgment text is
                    available after case access. Your
                    existing credit system will be used
                    for access.
                  </p>

                  <Button
                    onClick={
                      handleUnlockJudgment
                    }
                    disabled={
                      unlocking
                    }
                  >
                    {unlocking ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Unlocking Judgment...
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Access Full Judgment
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-6 gap-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Full Judgment Text
                    </h3>

                    <Button
                      onClick={
                        handleDownloadJudgmentPDF
                      }
                      className="ml-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
                    >
                      Download PDF
                    </Button>
                  </div>

                  <div className="mb-6 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                    <h4 className="font-medium text-gray-700 dark:text-gray-200 mb-2">
                      Case Information
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-300">
                          Title:
                        </span>

                        <span className="text-gray-900 dark:text-gray-100 ml-1">
                          {
                            caseData.data
                              .title
                          }
                        </span>
                      </div>

                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-300">
                          Date:
                        </span>

                        <span className="text-gray-900 dark:text-gray-100 ml-1">
                          {formatDate(
                            caseData.data
                              .publishdate
                          )}
                        </span>
                      </div>

                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-300">
                          Source:
                        </span>

                        <span className="text-gray-900 dark:text-gray-100 ml-1">
                          {
                            caseData.data
                              .docsource
                          }
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-600 pt-6">
                    <div
                      className="prose prose-headings:font-semibold prose-headings:text-gray-800 dark:prose-headings:text-gray-200 prose-p:text-justify prose-p:my-4 max-w-none text-sm leading-relaxed text-gray-900 dark:text-gray-100"
                      style={{
                        fontFamily:
                          "Georgia, serif",
                        lineHeight:
                          "1.8",
                        maxHeight:
                          showFullJudgment
                            ? "none"
                            : "500px",
                        overflow:
                          "hidden",
                        position:
                          "relative",
                      }}
                    >
                      <div
                        dangerouslySetInnerHTML={{
                          __html:
                            cleanedContent,
                        }}
                      />

                      {!showFullJudgment && (
                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-gray-800 to-transparent pointer-events-none" />
                      )}
                    </div>

                    <div className="mt-4 text-center">
                      <Button
                        variant="outline"
                        onClick={() =>
                          setShowFullJudgment(
                            !showFullJudgment
                          )
                        }
                        className="mx-auto flex items-center gap-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                      >
                        {showFullJudgment ? (
                          <>
                            <ChevronUp className="h-4 w-4" />
                            Show Less
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-4 w-4" />
                            Show Full Judgment
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}