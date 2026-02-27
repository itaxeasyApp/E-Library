// "use client";
// import React, { useState } from "react";
// import { FileText, Menu, X, Calculator, Receipt, Gavel, TrendingUp, Building, DollarSign, User, Mail, Calendar, Eye, Printer, Edit, Trash2, Plus, Download, Send, Save } from "lucide-react";
// import { formTemplates, generateFormContent, hasTemplate as importedHasTemplate, type FormData, type FormTemplate } from "../../lib/formtemplate_new";

// interface Document {
//   id: number;
//   name: string;
//   category: string;
//   createdOn: string;
//   nature: string;
//   fileName: string;
//   filedDate: string;
//   assYear: string;
//   software: string;
//   dms: string;
// }

// interface PreviewContent {
//   title: string;
//   content: string;
// }

// interface FormCategories {
//   [key: string]: string[];
// }

// // Create a fallback formTemplates object if the imported one is not valid
// const fallbackFormTemplates: Record<string, any> = {};

// // Define customTemplates globally to use in hasTemplate
// let customTemplates: Record<string, string> = {};

// // Create a local implementation of hasTemplate to use as a fallback
// const hasTemplate = (formName: string): boolean => {
//   if (!formName) return false;

//   // Check imported formTemplates first
//   if (typeof formTemplates === 'object' && formTemplates !== null && formName in formTemplates) {
//     console.log(`Form ${formName} found in imported formTemplates`);
//     return true;
//   }

//   // If the form name exists in customTemplates, consider it a valid template
//   if (typeof customTemplates === 'object' && customTemplates !== null && formName in customTemplates) {
//     console.log(`Form ${formName} found in customTemplates`);
//     return true;
//   }

//   console.log(`Form ${formName} not found in any template collection, using fallback`);
//   // Consider all forms valid for generating templates (fallback behavior)
//   return true;
// };

// export default function EnhancedDepartmentalLetters() {


//   const [showLettersTop, setShowLettersTop] = useState(false);
//   const [selectedTab, setSelectedTab] = useState("Tax");
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [activeDocument, setActiveDocument] = useState<number | null>(null);
//   const [selectedDocuments, setSelectedDocuments] = useState<number[]>([]);
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [showPreview, setShowPreview] = useState(false);
//   const [partyCode, setPartyCode] = useState("");
//   const [partyName, setPartyName] = useState("");
//   const [address, setAddress] = useState("");
//   const [email, setEmail] = useState("");
//   const [assYear, setAssYear] = useState("2026 - 2027");
//   const [gstNumber, setGstNumber] = useState("");
//   const [partnerName, setPartnerName] = useState("");
//   const [firmName, setFirmName] = useState("");
//   const [previewContent, setPreviewContent] = useState<PreviewContent | null>(null);
//   const [showEditForm, setShowEditForm] = useState(false);
//   const [editFormData, setEditFormData] = useState<FormData>({});
//   const [showEmailDialog, setShowEmailDialog] = useState(false);
//   const [emailAddress, setEmailAddress] = useState("");
//   const [place, setPlace] = useState("");
//   const [creationDate, setCreationDate] = useState(new Date().toISOString().split('T')[0]);
//   const [filedDate, setFiledDate] = useState("");
//   const [showTemplateEditor, setShowTemplateEditor] = useState(false);
//   const [editableTemplate, setEditableTemplate] = useState("");
//   // Use the global customTemplates variable with useState
//   const [localCustomTemplates, setCustomTemplates] = useState<{ [key: string]: string }>(customTemplates);
//   // Add missing state variables for PAN, bank details, etc.
//   const [panNumber, setPanNumber] = useState("");
//   const [wardNumber, setWardNumber] = useState("");
//   const [refundAmount, setRefundAmount] = useState("");
//   const [tdsAmount, setTdsAmount] = useState("");
//   const [bankName, setBankName] = useState("");
//   const [accountNumber, setAccountNumber] = useState("");
//   const [ifscCode, setIfscCode] = useState("");
//   const [showMultiEmailDialog, setShowMultiEmailDialog] = useState(false);
//   const [selectedEmailDocuments, setSelectedEmailDocuments] = useState<number[]>([]);
//   // Toast notification system

//   const [notifications, setNotifications] = useState<Array<{ id: number, message: string, type: 'success' | 'error' | 'info' }>>([]);

//   const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
//     const id = Date.now();
//     setNotifications(prev => [...prev, { id, message, type }]);
//     setTimeout(() => {
//       setNotifications(prev => prev.filter(n => n.id !== id));
//     }, 3000);
//   };

//   const tabs = [
//     { id: "Tax", label: "Tax", icon: Calculator },

//     { id: "GST", label: "GST", icon: DollarSign },
//   ];

//   // Tab-specific form categories
//   const getFormCategoriesForTab = (tabId: string): FormCategories => {
//     switch (tabId) {
//       case "Tax":
//         return {
//           Refund: [
//             "Income Tax Refund Application",
//             "Excess Payment Refund",
//             "Tax Credit Refund",
//             "Advance Tax Refund",
//           ],
//           Assessment: [
//             "Self Assessment Tax",
//             "Regular Assessment",
//             "Best Judgement Assessment",
//             "Reassessment Application",
//           ],
//           Appeal: [
//             "CIT(A) Appeal Filing",
//             "ITAT Appeal",
//             "High Court Appeal",
//             "Supreme Court Appeal",
//           ],
//           Penalty: [
//             "Penalty Waiver Application",
//             "Penalty Reduction Request",
//             "Interest Waiver",
//             "Late Filing Penalty",
//           ],
//           Rectification: [
//             "Section 154 Application",
//             "Error Correction Request",
//             "Computational Error",
//             "Clerical Mistake Correction",
//           ],
//           Compliance: [
//             "Return Filing Extension",
//             "Advance Tax Payment",
//             "Tax Audit Report",
//             "Transfer Pricing Documentation",
//           ],
//         };

//       // 

//       case "GST":
//         return {
//           GST_Registration: [
//             "New GST Registration",
//             "GST Registration Cancellation",
//             "Amendment in Registration",
//             "Voluntary Registration",
//           ],
//           GST_Returns: [
//             "GSTR-1 Filing",
//             "GSTR-3B Filing",
//             "GSTR-9 Annual Return",
//             "GSTR-4 Quarterly Return",
//           ],
//           GST_Refund: [
//             "Export Refund",
//             "Input Tax Credit Refund",
//             "Excess Payment Refund",
//             "Zero Rated Supply Refund",
//           ],
//           GST_Compliance: [
//             "GST Audit",
//             "GST Assessment",
//             "Notice Reply",
//             "Appeal Filing",
//           ],
//           GST_Invoice: [
//             "E-Invoice Generation",
//             "E-Way Bill",
//             "Invoice Correction",
//             "Credit Note",
//           ],
//         };

//       default:
//         return {
//           General: [
//             "General Application",
//             "Miscellaneous Request",
//             "Information Request",
//           ],
//         };
//     }
//   };

//   const formCategories = getFormCategoriesForTab(selectedTab);

//   const handleCategorySelect = (category: string) => {
//     setSelectedCategory(selectedCategory === category ? "" : category);
//   };
//   const handleFormSelect = (form: string) => {
//     const docExists = documents.some(
//       (doc) => doc.name === form && doc.category === selectedCategory
//     );

//     if (!docExists) {
//       const newDoc: Document = {
//         id: Date.now(),
//         name: form,
//         category: selectedCategory,
//         createdOn: new Date(creationDate).toLocaleDateString(),
//         nature: selectedCategory,
//         fileName: `${form.replace(/\s+/g, "_")}.pdf`,
//         filedDate: filedDate ? new Date(filedDate).toLocaleDateString() : "",
//         assYear: assYear,
//         software: "CompuTax",
//         dms: "Pending",
//       };

//       setDocuments([...documents, newDoc]);

//       setActiveDocument(newDoc.id);     // 👈 ADD THIS
//       setShowLettersTop(true);          // 👈 ADD THIS

//       showNotification(`"${form}" added to Documents List!`, 'success');
//     } else {
//       setShowLettersTop(true);          // 👈 optional but better UX
//       showNotification(`"${form}" already exists in Documents List!`, 'error');
//     }
//   };
//   const handleDocumentSelect = (docId: number) => {
//     const document = documents.find(doc => doc.id === docId);
//     if (!document) return;

//     if (selectedDocuments.includes(docId)) {
//       // Remove from selection if already selected
//       const newSelectedDocs = selectedDocuments.filter(id => id !== docId);
//       setSelectedDocuments(newSelectedDocs);

//       // Update active document
//       if (newSelectedDocs.length > 0) {
//         if (activeDocument === docId) {
//           setActiveDocument(newSelectedDocs[0]);
//         }
//       } else {
//         setActiveDocument(null);
//       }
//     } else {
//       // Add to selection
//       const newSelectedDocs = [...selectedDocuments, docId];
//       setSelectedDocuments(newSelectedDocs);

//       // Set as active document if it's the first one or no active document
//       if (!activeDocument) {
//         setActiveDocument(docId);
//       }
//     }
//   };

//   const getActiveDocumentForm = () => {
//     if (activeDocument) {
//       const doc = documents.find(d => d.id === activeDocument);
//       return doc?.name || null;
//     }
//     return null;
//   };

//   const getFormData = () => {
//     return {
//       gstNumber: editFormData.gstNumber || gstNumber,
//       partnerName: editFormData.partnerName || partnerName,
//       firmName: editFormData.firmName || firmName,
//       partyName: editFormData.partyName || partyName,
//       address: editFormData.address || address,
//       email: editFormData.email || email,
//       assYear: editFormData.assYear || assYear,
//       panNumber: editFormData.panNumber || panNumber,
//       refundAmount: editFormData.refundAmount || refundAmount,
//       refundReason: editFormData.refundReason || "",
//       place: editFormData.place || place,
//       wardNumber: editFormData.wardNumber || wardNumber,
//       tdsAmount: editFormData.tdsAmount || tdsAmount,
//       bankName: editFormData.bankName || bankName,
//       accountNumber: editFormData.accountNumber || accountNumber,
//       ifscCode: editFormData.ifscCode || ifscCode,
//       currentDate: new Date(creationDate).toLocaleDateString('en-IN', {
//         day: '2-digit',
//         month: '2-digit',
//         year: 'numeric'
//       }),
//     };
//   };

//   const generateCustomFormContent = (formName: string, formData: FormData) => {
//     if (!formName) {
//       return {
//         title: "Error",
//         content: "No form name provided"
//       };
//     }

//     console.log("Generating content for form:", formName);

//     // Check if we have a custom template for this form
//     if (localCustomTemplates[formName]) {
//       console.log("Using custom template for", formName);
//       return {
//         title: formName,
//         content: localCustomTemplates[formName]
//       };
//     }

//     // Check if formTemplates exists and has the specified form
//     if (typeof formTemplates === 'object' && formTemplates !== null && formName in formTemplates) {
//       console.log("Using imported template for", formName);
//       try {
//         // Check if it has a generateContent method
//         if (typeof formTemplates[formName]?.generateContent === 'function') {
//           const generatedContent = formTemplates[formName].generateContent(formData);
//           return {
//             title: formTemplates[formName].title || formName,
//             content: generatedContent
//           };
//         }
//       } catch (error) {
//         console.error("Error using template directly:", error);
//       }
//     }

//     // Otherwise use the generateFormContent function
//     try {
//       if (typeof generateFormContent === 'function') {
//         console.log("Calling generateFormContent for", formName);
//         const result = generateFormContent(formName, formData);
//         console.log("Result from generateFormContent:", result);
//         if (result) return result;
//       } else {
//         console.warn("generateFormContent is not a function", typeof generateFormContent);
//       }
//     } catch (error) {
//       console.error("Error generating form content:", error);
//     }

//     // Create a basic template if generateFormContent failed
//     console.log("Using fallback template for", formName);

//     // Create a more detailed fallback template using the available form data
//     const formattedDate = new Date().toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric'
//     });

//     console.log("Creating comprehensive fallback template for", formName);

//     let fallbackTemplate = `
// ======================================
// ${formName.toUpperCase()}
// ======================================
// Date: ${formData.currentDate || formattedDate}

// To,
// ${formData.partyName || "Party Name"}
// ${formData.address || "Address"}

// Subject: ${formName}

// Dear ${formData.partyName || "Sir/Madam"},

// This is regarding ${formName}. Please find the details below:

// `;

//     // Add any available form data to the fallback template
//     if (formData.assYear) fallbackTemplate += `Assessment Year: ${formData.assYear}\n`;
//     if (formData.panNumber) fallbackTemplate += `PAN: ${formData.panNumber}\n`;
//     if (formData.gstNumber) fallbackTemplate += `GST Number: ${formData.gstNumber}\n`;
//     if (formData.refundAmount) fallbackTemplate += `Refund Amount: ${formData.refundAmount}\n`;
//     if (formData.tdsAmount) fallbackTemplate += `TDS Amount: ${formData.tdsAmount}\n`;
//     if (formData.wardNumber) fallbackTemplate += `Ward Number: ${formData.wardNumber}\n`;

//     fallbackTemplate += `\nPlease let us know if you require any additional information.

// Yours Sincerely,
// ${formData.firmName || "Your Firm Name"}
// ${formData.place || "Place"}
// `;

//     return {
//       title: formName,
//       content: fallbackTemplate
//     };
//   };

//   const handleCreate = () => {
//     const formToUse = getActiveDocumentForm();
//     if (formToUse && typeof hasTemplate === 'function' && hasTemplate(formToUse)) {
//       const formData = getFormData();

//       const generatedForm = generateCustomFormContent(formToUse, formData);
//       console.log("Creating form:", generatedForm);
//       showNotification(`Form "${formToUse}" created successfully!`, 'success');
//     } else {
//       showNotification("Please select a document first or template not available", 'error');
//     }
//   };

//   const handlePreview = () => {
//     const formToUse = getActiveDocumentForm();
//     console.log("Preview form to use:", formToUse);
//     console.log("Available formTemplates:", formTemplates ? Object.keys(formTemplates) : "formTemplates is undefined");

//     if (formToUse) {
//       // Always attempt to show something
//       const formData = getFormData();
//       console.log("Form data for preview:", formData);

//       try {
//         // Store the generated content for preview
//         const generatedForm = generateCustomFormContent(formToUse, formData);
//         console.log("Generated form content for preview:", generatedForm);

//         if (generatedForm && generatedForm.content) {
//           setPreviewContent(generatedForm);
//           setShowPreview(true);
//         } else {
//           console.error("Generated form has no content");
//           // Still show the preview with an error message
//           setPreviewContent({
//             title: formToUse,
//             content: `No template content could be generated for "${formToUse}".\n\nThis might be because the template is not properly defined or there was an error during generation.\n\nPlease check the browser console for more details.`
//           });
//           setShowPreview(true);
//           showNotification("Using fallback template content", 'info');
//         }
//       } catch (error) {
//         console.error("Error in handlePreview:", error);
//         // Always show something in preview even after error
//         setPreviewContent({
//           title: formToUse,
//           content: `Error generating preview for "${formToUse}".\n\nPlease check the browser console for details.\n\nError: ${error instanceof Error ? error.message : String(error)}`
//         });
//         setShowPreview(true);
//         showNotification("Error generating template, using fallback", 'error');
//       }
//     } else {
//       console.log("No form selected");
//       showNotification("Please select a document first", 'error');
//     }
//   };

//   const handlePrint = () => {
//     const formToUse = getActiveDocumentForm();
//     if (formToUse && typeof hasTemplate === 'function' && hasTemplate(formToUse)) {
//       const formData = getFormData();

//       const generatedForm = generateCustomFormContent(formToUse, formData);

//       if (generatedForm) {
//         const printWindow = window.open("", "_blank");
//         if (printWindow) {
//           printWindow.document.write(`
//         <html>
//           <head>
//             <title>${generatedForm.title}</title>
//             <style>
//               body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
//               h1 { text-align: center; margin-bottom: 30px; }
//               pre { white-space: pre-wrap; font-family: Arial, sans-serif; }
//             </style>
//           </head>
//           <body>
//             <h1>${generatedForm.title}</h1>
//             <pre>${generatedForm.content}</pre>
//             <script>window.print(); window.close();</script>
//           </body>
//         </html>
//       `);
//           printWindow.document.close();
//         }
//       }
//     } else {
//       showNotification("Please select a document first or template not available", 'error');
//     }
//   };

//   const handleEdit = () => {
//     const formToUse = getActiveDocumentForm();
//     if (formToUse) {
//       // Initialize edit form with current data - now includes all fields
//       const currentFormData: FormData = {
//         gstNumber: gstNumber || "",
//         partnerName: partnerName || "",
//         firmName: firmName || "",
//         partyName: partyName || "",
//         address: address || "",
//         email: email || "",
//         assYear,
//         panNumber: panNumber || "",
//         refundAmount: refundAmount || "",
//         refundReason: "",
//         place: place || "",
//         wardNumber: wardNumber || "",
//         tdsAmount: tdsAmount || "",
//         bankName: bankName || "",
//         accountNumber: accountNumber || "",
//         ifscCode: ifscCode || "",
//         currentDate: new Date(creationDate).toLocaleDateString('en-IN', {
//           day: '2-digit',
//           month: '2-digit',
//           year: 'numeric'
//         }),
//       };
//       setEditFormData(currentFormData);

//       // Generate current template content for editing
//       if (formToUse && typeof hasTemplate === 'function' && hasTemplate(formToUse)) {
//         const generatedForm = generateCustomFormContent(formToUse, currentFormData);
//         if (generatedForm) {
//           setEditableTemplate(generatedForm.content);
//         }
//       }

//       setShowEditForm(true);
//     } else {
//       showNotification("Please select a document first", 'error');
//     }
//   };

//   const handleSendMail = () => {
//     if (documents.length === 0) {
//       showNotification("No documents available to send", 'error');
//       return;
//     }

//     if (documents.length === 1) {
//       // If only one document, send it directly
//       setEmailAddress(email || "example@gmail.com");
//       setShowEmailDialog(true);
//     } else {
//       // If multiple documents, ask user to choose
//       const choice = confirm(
//         `You have ${documents.length} documents. Do you want to:\n\n` +
//         `✓ OK - Send MULTIPLE documents in one email\n` +
//         `✗ Cancel - Send only the SELECTED document`
//       );

//       if (choice) {
//         // Send multiple documents
//         setSelectedEmailDocuments(documents.map(doc => doc.id));
//         setShowMultiEmailDialog(true);
//       } else {
//         // Send only active document
//         if (activeDocument) {
//           setEmailAddress(email || "example@gmail.com");
//           setShowEmailDialog(true);
//         } else {
//           showNotification("Please select a document first", 'error');
//         }
//       }
//     }
//   };

//   const handleEmailSend = () => {
//     const formToUse = getActiveDocumentForm();
//     if (formToUse && typeof hasTemplate === 'function' && hasTemplate(formToUse) && emailAddress) {
//       const formData = {
//         ...getFormData(),
//         email: emailAddress,
//       };

//       const generatedForm = generateCustomFormContent(formToUse, formData);

//       if (generatedForm) {
//         // Create mailto link with the form content
//         const subject = encodeURIComponent(generatedForm.title);
//         const body = encodeURIComponent(`Please find the ${generatedForm.title} below:\n\n${generatedForm.content}`);
//         const mailtoLink = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

//         // Open email client
//         window.open(mailtoLink);

//         showNotification(`Email prepared for ${emailAddress}. Your default email client should open.`, 'success');
//         setShowEmailDialog(false);
//       }
//     } else {
//       showNotification("Please provide a valid email address", 'error');
//     }
//   };

//   const handleMultiEmailSend = () => {
//     if (selectedEmailDocuments.length === 0 || !emailAddress) {
//       showNotification("Please select documents and provide an email address", 'error');
//       return;
//     }

//     const formData = {
//       ...getFormData(),
//       email: emailAddress,
//     };

//     let combinedContent = "";
//     let allTitles: string[] = [];

//     selectedEmailDocuments.forEach((docId, index) => {
//       const doc = documents.find(d => d.id === docId);
//       if (doc && typeof hasTemplate === 'function' && hasTemplate(doc.name)) {
//         const generatedForm = generateCustomFormContent(doc.name, formData);
//         if (generatedForm) {
//           allTitles.push(generatedForm.title);
//           combinedContent += `\n\n${'='.repeat(60)}\n`;
//           combinedContent += `${index + 1}. ${generatedForm.title}\n`;
//           combinedContent += `${'='.repeat(60)}\n\n`;
//           combinedContent += generatedForm.content;
//         }
//       }
//     });

//     if (combinedContent) {
//       const subject = encodeURIComponent(`Multiple Forms: ${allTitles.join(', ')}`);
//       const body = encodeURIComponent(`Please find the following ${selectedEmailDocuments.length} forms below:${combinedContent}`);
//       const mailtoLink = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

//       // Open email client
//       window.open(mailtoLink);

//       showNotification(`Email with ${selectedEmailDocuments.length} forms prepared for ${emailAddress}. Your default email client should open.`, 'success');
//       setShowMultiEmailDialog(false);
//       setSelectedEmailDocuments([]);
//     } else {
//       showNotification("Failed to generate email content", 'error');
//     }
//   };

//   const handleSaveEdit = () => {
//     const formToUse = getActiveDocumentForm();
//     // Save the edited template content if it was modified
//     if (showTemplateEditor && editableTemplate && formToUse) {
//       const updatedTemplates = {
//         ...localCustomTemplates,
//         [formToUse]: editableTemplate
//       };

//       // Update both the state and the global variable
//       setCustomTemplates(updatedTemplates);
//       customTemplates = updatedTemplates;
//     }

//     // Update the main form data with edited values - now properly saves all fields
//     if (editFormData.partyName !== undefined) setPartyName(editFormData.partyName);
//     if (editFormData.address !== undefined) setAddress(editFormData.address);
//     if (editFormData.email !== undefined) setEmail(editFormData.email);
//     if (editFormData.gstNumber !== undefined) setGstNumber(editFormData.gstNumber);
//     if (editFormData.partnerName !== undefined) setPartnerName(editFormData.partnerName);
//     if (editFormData.firmName !== undefined) setFirmName(editFormData.firmName);
//     if (editFormData.assYear !== undefined) setAssYear(editFormData.assYear);
//     if (editFormData.place !== undefined) setPlace(editFormData.place);
//     if (editFormData.panNumber !== undefined) setPanNumber(editFormData.panNumber);
//     if (editFormData.wardNumber !== undefined) setWardNumber(editFormData.wardNumber);
//     if (editFormData.refundAmount !== undefined) setRefundAmount(editFormData.refundAmount);
//     if (editFormData.tdsAmount !== undefined) setTdsAmount(editFormData.tdsAmount);
//     if (editFormData.bankName !== undefined) setBankName(editFormData.bankName);
//     if (editFormData.accountNumber !== undefined) setAccountNumber(editFormData.accountNumber);
//     if (editFormData.ifscCode !== undefined) setIfscCode(editFormData.ifscCode);

//     setShowEditForm(false);
//     setShowTemplateEditor(false);

//     const message = showTemplateEditor && editableTemplate && formToUse
//       ? "Form data and template content updated successfully!"
//       : "Form data updated successfully!";
//     showNotification(message, 'success');
//   };

//   const handleDelete = (docId: number) => {
//     setDocuments(documents.filter((doc) => doc.id !== docId));
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-gray-950 transition-colors duration-300 mt-4">
//       {/* Header */}
//       <header className="bg-white  border-slate-200 dark:border-gray-700 sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-gray-900/90">

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//           <div className="flex justify-between items-center h-16">

//             {/* Left Section */}
//             <div className="flex items-center gap-4">

//               <div className="bg-blue-600/10 p-2 rounded-lg">
//                 <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
//               </div>

//               <div className="leading-tight">
//                 <h1 className="text-lg font-semibold text-slate-900 dark:text-white tracking-wide">
//                   Departmental Letter
//                 </h1>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   CompuTax Management System
//                 </p>
//               </div>

//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="lg:hidden p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-700 transition-colors"
//             >
//               {isMobileMenuOpen ? (
//                 <X className="h-6 w-6" />
//               ) : (
//                 <Menu className="h-6 w-6" />
//               )}
//             </button>

//             {/* Desktop Tabs */}
//             <nav className="hidden lg:flex items-center gap-2 bg-slate-100 dark:bg-gray-800 p-1 rounded-lg">

//               {tabs.map((tab) => {
//                 const Icon = tab.icon;

//                 return (
//                   <button
//                     key={tab.id}
//                     onClick={() => setSelectedTab(tab.id)}
//                     className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${selectedTab === tab.id
//                         ? "bg-blue-600 text-white shadow-sm"
//                         : "text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-gray-700"
//                       }`}
//                   >
//                     <Icon className="h-4 w-4" />
//                     {tab.label}
//                   </button>
//                 );
//               })}

//             </nav>

//           </div>
//           {/* Mobile Dropdown */}
//           {isMobileMenuOpen && (
//             <div className="lg:hidden py-3 border-t border-slate-200 dark:border-gray-700">
//               <div className="flex flex-col gap-2">
//                 {tabs.map((tab) => {
//                   const Icon = tab.icon;
//                   return (
//                     <button
//                       key={tab.id}
//                       onClick={() => {
//                         setSelectedTab(tab.id);
//                         setIsMobileMenuOpen(false);
//                       }}
//                       className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm ${selectedTab === tab.id
//                           ? "bg-blue-600 text-white"
//                           : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-700"
//                         }`}
//                     >
//                       <Icon className="h-4 w-4" />
//                       {tab.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//         </div>
//       </header>



//       {/* Categories + Right Panel (Header ke just neeche) */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-2">
//         <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-3 items-start">



//           {/* LEFT: Category Pills */}
//           <div className="bg-white dark:bg-gray-800 rounded-lg border border-slate-200 dark:border-gray-700 px-3 py-2">
//             <div className="flex items-center justify-between gap-2 mb-1">
//               <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
//                 Form Categories
//               </h2>

//               {selectedCategory && (
//                 <button
//                   onClick={() => setSelectedCategory("")}
//                   className="text-[11px] px-2 py-1 rounded-md bg-slate-100 dark:bg-gray-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-gray-600"
//                 >
//                   Clear
//                 </button>
//               )}
//             </div>

//             <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1">
//               {Object.keys(formCategories).map((category) => (
//                 <button
//                   key={category}
//                   onClick={() => handleCategorySelect(category)}
//                   className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${selectedCategory === category
//                       ? "bg-blue-600 text-white border-blue-600"
//                       : "bg-slate-50 dark:bg-gray-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-gray-600 hover:bg-slate-100 dark:hover:bg-gray-600"
//                     }`}
//                 >
//                   <span className="whitespace-nowrap">{category.replace(/_/g, " ")}</span>
//                   <span
//                     className={`px-2 py-0.5 rounded-full text-[11px] ${selectedCategory === category
//                         ? "bg-white/20 text-white"
//                         : "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
//                       }`}
//                   >
//                     {formCategories[category]?.length || 0}
//                   </span>
//                 </button>
//               ))}
//             </div>
//           </div>


//           {/* RIGHT: Selected Category Forms (Right side open) */}
//           <div className="bg-white dark:bg-gray-800 rounded-lg border border-slate-200 dark:border-gray-700 px-3 py-2">
//             <div className="flex items-center justify-between gap-2 mb-2">
//               <div className="min-w-0">
//                 <p className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">
//                   {selectedCategory
//                     ? `${selectedCategory.replace(/_/g, " ")} Forms`
//                     : "Select a category"}
//                 </p>
//                 <p className="text-[11px] text-slate-500 dark:text-slate-400">
//                   {selectedCategory ? "Click to add in Documents List" : "Forms will appear here"}
//                 </p>
//               </div>

//               {selectedCategory && (
//                 <div className="flex items-center gap-2 text-[11px]">
//                   <span className="bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-md">
//                     {formCategories[selectedCategory]?.length || 0} available
//                   </span>
//                   <span className="bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 px-2 py-1 rounded-md">
//                     {documents.filter(doc => doc.category === selectedCategory).length} created
//                   </span>
//                 </div>
//               )}
//             </div>


//             {!selectedCategory ? (
//               <div className="border border-dashed border-slate-200 dark:border-gray-700 rounded-lg p-3 text-center">
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   👈 Choose a category to view forms
//                 </p>
//               </div>
//             ) : (
//               <>
//                 <div className="max-h-44 overflow-y-auto border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-700 rounded-lg">
//                   {formCategories[selectedCategory]?.map((form: string) => {
//                     const isCreated = documents.some(
//                       (doc) => doc.name === form && doc.category === selectedCategory
//                     );

//                     return (
//                       <button
//                         key={form}
//                         onClick={() => handleFormSelect(form)}
//                         className={`w-full px-3 py-2 text-left text-xs border-b border-slate-200/70 dark:border-gray-600 last:border-b-0 transition-colors ${isCreated
//                             ? "bg-green-50/60 dark:bg-green-900/20"
//                             : "hover:bg-white/60 dark:hover:bg-gray-600/40"
//                           }`}
//                       >
//                         <div className="flex items-center justify-between gap-3">
//                           <span className={`truncate ${isCreated ? "text-green-700 dark:text-green-300 font-medium" : "text-slate-700 dark:text-slate-200"}`}>
//                             {form}
//                             {isCreated && <span className="ml-2 text-[11px]">✓</span>}
//                           </span>

//                           <span
//                             className={`shrink-0 text-[11px] px-2 py-1 rounded-md ${isCreated
//                                 ? "bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300"
//                                 : "bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300"
//                               }`}
//                           >
//                             {isCreated ? "Created" : "Add"}
//                           </span>
//                         </div>
//                       </button>
//                     );
//                   })}
//                 </div>

//               </>
//             )}
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs mb-4">
//             <button
//               onClick={handleCreate}
//               className={`flex items-center justify-center px-2 py-1 border rounded transition-all duration-200 ${activeDocument
//                 ? "bg-green-100 dark:bg-green-800 dark:bg-green-800 border-green-300 dark:border-green-600 dark:border-green-600 hover:bg-green-200 dark:hover:bg-green-700 dark:hover:bg-green-700 text-green-700 dark:text-green-300 dark:text-green-300"
//                 : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                 }`}
//               disabled={!activeDocument}
//             >
//               <Plus className="h-3 w-3 mr-1" />
//               C. Create
//             </button>
//             <button
//               onClick={handlePrint}
//               className={`flex items-center justify-center px-2 py-1 border rounded transition-all duration-200 ${activeDocument
//                 ? "bg-blue-100 dark:bg-blue-800 border-blue-300 dark:border-blue-600 hover:bg-blue-200 dark:hover:bg-blue-700 text-blue-700 dark:text-blue-300"
//                 : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                 }`}
//               disabled={!activeDocument}
//             >
//               <Printer className="h-3 w-3 mr-1" />
//               P. Print
//             </button>
//             <button
//               onClick={handlePreview}
//               className={`flex items-center justify-center px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                 ? "bg-purple-100 dark:bg-purple-800 border-purple-300 dark:border-purple-600 hover:bg-purple-200 dark:hover:bg-purple-700 text-purple-700 dark:text-purple-300"
//                 : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                 }`}
//               disabled={!activeDocument}
//             >
//               <Eye className="h-3 w-3 mr-1" />
//               V. Preview
//             </button>
//             <button
//               onClick={handleEdit}
//               className={`flex items-center justify-center px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                 ? "bg-orange-100 dark:bg-orange-800 border-orange-300 dark:border-orange-600 hover:bg-orange-200 dark:hover:bg-orange-700 text-orange-700 dark:text-orange-300"
//                 : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                 }`}
//               disabled={!activeDocument}
//             >
//               <Edit className="h-3 w-3 mr-1" />
//               E. Edit
//             </button>
//             <button
//               className={`px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                 ? "bg-red-100 dark:bg-red-800 border-red-300 dark:border-red-600 hover:bg-red-200 dark:hover:bg-red-700 text-red-700 dark:text-red-300"
//                 : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                 }`}
//               disabled={!activeDocument}
//             >
//               D. Delete
//             </button>
//             <button
//               onClick={handleSendMail}
//               className={`flex items-center justify-center px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                 ? "bg-green-100 dark:bg-green-800 dark:bg-green-800 border-green-300 dark:border-green-600 dark:border-green-600 hover:bg-green-200 dark:hover:bg-green-700 dark:hover:bg-green-700 text-green-700 dark:text-green-300 dark:text-green-300"
//                 : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                 }`}
//               disabled={!activeDocument}
//             >
//               <Send className="h-3 w-3 mr-1" />
//               S. Send Mail
//             </button>
//             <button className="px-3 py-2 bg-slate-200 dark:bg-gray-600 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-300 dark:hover:bg-gray-500 text-slate-700 dark:text-slate-300 transition-all duration-200">
//               X. Exit
//             </button>
//             <button className="px-3 py-2 bg-slate-200 dark:bg-gray-600 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-300 dark:hover:bg-gray-500 text-slate-700 dark:text-slate-300 transition-all duration-200">
//               L. Login
//             </button>
//           </div>

//         </div>
//       </div>

//       {/* Tab Statistics Section */}


//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 ">
//         <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
//           {/* Left Panel */}
//           <div className="space-y-2">
//             {/* Party Details */}
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-slate-200 dark:border-gray-700 dark:border-gray-700 p-4">


//               <div className="space-y-2">
//                 <div>
//                   <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                     Party Name:
//                   </span>
//                   <input
//                     value={partyName}
//                     onChange={(e) => setPartyName(e.target.value)}
//                     className="mt-1 w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="e.g., Abha Gaur"
//                   />
//                 </div>

//                 <div>
//                   <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                     Address:
//                   </span>
//                   <textarea
//                     value={address}
//                     onChange={(e) => setAddress(e.target.value)}
//                     rows={1}
//                     className="mt-1 w-full px-3 py-1 resize-none border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="e.g., 35 Khurjey Wala Mohalla..."
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                   <div>
//                     <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                       Email:
//                     </span>
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="mt-1 w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="e.g., example@gmail.com"
//                     />
//                   </div>
//                   <div>
//                     <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                       GST Number:
//                     </span>
//                     <input
//                       value={gstNumber}
//                       onChange={(e) => setGstNumber(e.target.value)}
//                       className="mt-1 w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="e.g., 07AABCU9603R1ZV"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                   <div>
//                     <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                       Partner Name:
//                     </span>
//                     <input
//                       value={partnerName}
//                       onChange={(e) => setPartnerName(e.target.value)}
//                       className="mt-1 w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="e.g., Raj Kumar Kushwah"
//                     />
//                   </div>
//                   <div>
//                     <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                       Firm Name:
//                     </span>
//                     <input
//                       value={firmName}
//                       onChange={(e) => setFirmName(e.target.value)}
//                       className="mt-1 w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="e.g., Anshul Goods Carriers"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                     Place:
//                   </span>
//                   <input
//                     value={place}
//                     onChange={(e) => setPlace(e.target.value)}
//                     className="mt-1 w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="e.g., Fatehpur"
//                   />
//                 </div>
//               </div>

//               <div className="mt-3 flex justify-end">
//                 <div className="flex items-center space-x-2">
//                   <Calendar className="h-4 w-4 text-blue-600" />
//                   <label className="text-xs font-medium text-blue-600 dark:text-blue-400">
//                     Ass. Year:
//                   </label>
//                   <select
//                     value={assYear}
//                     onChange={(e) => setAssYear(e.target.value)}
//                     className="px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   >
//                     <option>2026 - 2027</option>
//                     <option>2025 - 2026</option>
//                     <option>2024 - 2025</option>
//                   </select>
//                 </div>
//               </div>
//             </div>


//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-slate-200 dark:border-gray-700 dark:border-gray-700 p-4">


//               {/* Category Tabs */}


//               {/* Forms List */}

//             </div>
//           </div>

//           {/* Right Panel */}
//           <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-slate-200 dark:border-gray-700 dark:border-gray-700 overflow-hidden">
//             <div className="bg-blue-600 text-white text-center py-2">
//               <h2 className="text-lg font-bold">Documents List</h2>
//             </div>

//             {/* Document Selection Dropdown */}
//             {documents.length > 0 && (
//               <div className="p-4 border-b border-slate-200 dark:border-gray-700 dark:border-gray-700">
//                 <div className="flex items-center gap-3">
//                   <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
//                     Select Document to Work With:
//                   </label>
//                   <select
//                     value={activeDocument || ""}
//                     onChange={(e) => {
//                       const docId = e.target.value ? parseInt(e.target.value) : null;
//                       setActiveDocument(docId);
//                       if (docId) {
//                         setSelectedDocuments([docId]);
//                       } else {
//                         setSelectedDocuments([]);
//                       }
//                     }}
//                     className="flex-1 px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
//                   >
//                     <option value="">-- Select a document --</option>
//                     {documents.map((doc) => (
//                       <option key={doc.id} value={doc.id}>
//                         {doc.name} ({doc.nature}) - {doc.createdOn}
//                       </option>
//                     ))}
//                   </select>
//                   {activeDocument && (
//                     <button
//                       onClick={() => {
//                         setActiveDocument(null);
//                         setSelectedDocuments([]);
//                       }}
//                       className="px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-xs"
//                     >
//                       Clear
//                     </button>
//                   )}
//                 </div>
//                 {activeDocument && (
//                   <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs text-green-800">
//                     ✓ Selected: {documents.find(d => d.id === activeDocument)?.name} - Ready for operations
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Document Table */}
//             <div className="p-3">
//               <div className="border border-slate-200 dark:border-gray-700 dark:border-gray-600 rounded-md overflow-hidden">
//                 <div className="bg-blue-50 dark:bg-blue-900 dark:bg-gray-700 grid grid-cols-9 gap-1 px-2 py-2 text-xs font-semibold items-center text-center text-slate-900 dark:text-white border-b border-slate-200 dark:border-gray-700 dark:border-gray-600">
//                   <div>Select</div>
//                   <div>Created on</div>
//                   <div>Nature</div>
//                   <div>File Name</div>
//                   <div>Filed Date</div>
//                   <div>A.Y.</div>
//                   <div>Software</div>
//                   <div>DMS</div>
//                   <div>Actions</div>
//                 </div>

//                 <div className="max-h-52 overflow-y-auto">
//                   {documents.length === 0 ? (
//                     <div className="h-40 bg-slate-50 dark:bg-gray-700 flex items-center justify-center">
//                       <p className="text-slate-500 dark:text-slate-400 text-xs">
//                         No documents available. Create documents by selecting from Form Categories.
//                       </p>
//                     </div>
//                   ) : (
//                     documents.map((doc) => (
//                       <div
//                         key={doc.id}
//                         className={`grid grid-cols-9 gap-1 p-3 text-xs border-b border-slate-100 dark:border-gray-600 transition-colors ${activeDocument === doc.id
//                           ? "bg-blue-100 dark:bg-blue-800 border-blue-300 dark:border-blue-600"
//                           : "hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700"
//                           }`}
//                       >
//                         <div className="flex items-center justify-center">
//                           <input
//                             type="radio"
//                             name="selectedDocument"
//                             checked={activeDocument === doc.id}
//                             onChange={() => {
//                               setActiveDocument(doc.id);
//                               setSelectedDocuments([doc.id]);
//                             }}
//                             className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                           />
//                         </div>
//                         <div>{doc.createdOn}</div>
//                         <div>{doc.nature}</div>
//                         <div className="truncate" title={doc.fileName}>
//                           {doc.fileName}
//                           {activeDocument === doc.id && (
//                             <span className="ml-1 bg-green-500 text-white px-1 rounded text-xs">
//                               Active
//                             </span>
//                           )}
//                         </div>
//                         <div>{doc.filedDate || "-"}</div>
//                         <div>{doc.assYear}</div>
//                         <div>{doc.software}</div>
//                         <div>{doc.dms}</div>
//                         <div onClick={(e) => e.stopPropagation()}>
//                           <button
//                             onClick={() => handleDelete(doc.id)}
//                             className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
//                             title="Delete"
//                           >
//                             <Trash2 className="h-3 w-3" />
//                           </button>
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>

//               {/* Bottom Controls */}
//               <div className="p-2 border-t border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-700">
//                 <div className="flex flex-wrap items-center gap-4 mb-4 text-xs">
//                   <div className="flex items-center gap-2">
//                     <span className="text-slate-700 dark:text-slate-300">Letters Creation Date:</span>
//                     <input
//                       type="date"
//                       value={creationDate}
//                       onChange={(e) => setCreationDate(e.target.value)}
//                       className="px-2 py-1 border border-slate-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <button
//                       onClick={() => {
//                         if (activeDocument) {
//                           // Update creation date for only the selected document
//                           setDocuments(documents.map(doc =>
//                             doc.id === activeDocument
//                               ? { ...doc, createdOn: new Date(creationDate).toLocaleDateString() }
//                               : doc
//                           ));
//                           const selectedDocName = documents.find(d => d.id === activeDocument)?.name;
//                           showNotification(`Creation date updated for "${selectedDocName}"!`, 'success');
//                         } else {
//                           showNotification("Please select a document first!", 'error');
//                         }
//                       }}
//                       className={`px-3 py-1 rounded transition-colors ${activeDocument
//                         ? "bg-blue-600 text-white hover:bg-blue-700"
//                         : "bg-gray-400 text-gray-600 cursor-not-allowed"
//                         }`}
//                       disabled={!activeDocument}
//                     >
//                       U. Update
//                     </button>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <span className="text-slate-700 dark:text-slate-300">Letters Filing Date:</span>
//                     <input
//                       type="date"
//                       value={filedDate}
//                       onChange={(e) => setFiledDate(e.target.value)}
//                       className="px-2 py-1 border border-slate-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <button
//                       onClick={() => {
//                         if (filedDate) {
//                           if (activeDocument) {
//                             // Update filed date for only the selected document
//                             setDocuments(documents.map(doc =>
//                               doc.id === activeDocument
//                                 ? { ...doc, filedDate: new Date(filedDate).toLocaleDateString() }
//                                 : doc
//                             ));
//                             const selectedDocName = documents.find(d => d.id === activeDocument)?.name;
//                             showNotification(`Filed date updated for "${selectedDocName}"!`, 'success');
//                           } else {
//                             showNotification("Please select a document first!", 'error');
//                           }
//                         } else {
//                           showNotification("Please select a filing date first!", 'error');
//                         }
//                       }}
//                       className={`px-3 py-1 rounded transition-colors ${activeDocument && filedDate
//                         ? "bg-blue-600 text-white hover:bg-blue-700"
//                         : "bg-gray-400 text-gray-600 cursor-not-allowed"
//                         }`}
//                       disabled={!activeDocument || !filedDate}
//                     >
//                       F. Filed
//                     </button>
//                   </div>
//                 </div>

//                 <h3 className="text-center font-bold text-slate-900 dark:text-white mb-4">
//                   Letters
//                 </h3>

//                 {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs mb-4">
//                   <button
//                     onClick={handleCreate}
//                     className={`flex items-center justify-center px-2 py-1 border rounded transition-all duration-200 ${activeDocument
//                       ? "bg-green-100 dark:bg-green-800 dark:bg-green-800 border-green-300 dark:border-green-600 dark:border-green-600 hover:bg-green-200 dark:hover:bg-green-700 dark:hover:bg-green-700 text-green-700 dark:text-green-300 dark:text-green-300"
//                       : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                       }`}
//                     disabled={!activeDocument}
//                   >
//                     <Plus className="h-3 w-3 mr-1" />
//                     C. Create
//                   </button>
//                   <button
//                     onClick={handlePrint}
//                     className={`flex items-center justify-center px-2 py-1 border rounded transition-all duration-200 ${activeDocument
//                       ? "bg-blue-100 dark:bg-blue-800 border-blue-300 dark:border-blue-600 hover:bg-blue-200 dark:hover:bg-blue-700 text-blue-700 dark:text-blue-300"
//                       : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                       }`}
//                     disabled={!activeDocument}
//                   >
//                     <Printer className="h-3 w-3 mr-1" />
//                     P. Print
//                   </button>
//                   <button
//                     onClick={handlePreview}
//                     className={`flex items-center justify-center px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                       ? "bg-purple-100 dark:bg-purple-800 border-purple-300 dark:border-purple-600 hover:bg-purple-200 dark:hover:bg-purple-700 text-purple-700 dark:text-purple-300"
//                       : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                       }`}
//                     disabled={!activeDocument}
//                   >
//                     <Eye className="h-3 w-3 mr-1" />
//                     V. Preview
//                   </button>
//                   <button
//                     onClick={handleEdit}
//                     className={`flex items-center justify-center px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                       ? "bg-orange-100 dark:bg-orange-800 border-orange-300 dark:border-orange-600 hover:bg-orange-200 dark:hover:bg-orange-700 text-orange-700 dark:text-orange-300"
//                       : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                       }`}
//                     disabled={!activeDocument}
//                   >
//                     <Edit className="h-3 w-3 mr-1" />
//                     E. Edit
//                   </button>
//                   <button
//                     className={`px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                       ? "bg-red-100 dark:bg-red-800 border-red-300 dark:border-red-600 hover:bg-red-200 dark:hover:bg-red-700 text-red-700 dark:text-red-300"
//                       : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                       }`}
//                     disabled={!activeDocument}
//                   >
//                     D. Delete
//                   </button>
//                   <button
//                     onClick={handleSendMail}
//                     className={`flex items-center justify-center px-3 py-2 border rounded transition-all duration-200 ${activeDocument
//                       ? "bg-green-100 dark:bg-green-800 dark:bg-green-800 border-green-300 dark:border-green-600 dark:border-green-600 hover:bg-green-200 dark:hover:bg-green-700 dark:hover:bg-green-700 text-green-700 dark:text-green-300 dark:text-green-300"
//                       : "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
//                       }`}
//                     disabled={!activeDocument}
//                   >
//                     <Send className="h-3 w-3 mr-1" />
//                     S. Send Mail
//                   </button>
//                   <button className="px-3 py-2 bg-slate-200 dark:bg-gray-600 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-300 dark:hover:bg-gray-500 text-slate-700 dark:text-slate-300 transition-all duration-200">
//                     X. Exit
//                   </button>
//                   <button className="px-3 py-2 bg-slate-200 dark:bg-gray-600 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-300 dark:hover:bg-gray-500 text-slate-700 dark:text-slate-300 transition-all duration-200">
//                     L. Login
//                   </button>
//                 </div> */}

//                 {!activeDocument && documents.length > 0 && (
//                   <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
//                     <p className="text-xs text-yellow-800">
//                       ⚠️ Please select a document from the dropdown or table above to enable operations
//                     </p>
//                   </div>
//                 )}

//                 <div className="flex flex-col sm:flex-row justify-center gap-2">
//                   <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
//                     Y. PDF for uploading to IT Portal
//                   </button>
//                   <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
//                     M. Computation
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Preview Modal */}
//         {showPreview && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
//               <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700 dark:border-gray-700">
//                 <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
//                   {previewContent?.title || "Document Preview"}
//                 </h3>
//                 <button
//                   onClick={() => setShowPreview(false)}
//                   className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//               <div className="p-4 overflow-y-auto max-h-[calc(90vh-8rem)]">
//                 {previewContent && previewContent.content ? (
//                   <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-900 dark:text-white">
//                     {previewContent.content}
//                   </pre>
//                 ) : (
//                   <div className="bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-200 p-4 rounded-md">
//                     <p className="font-bold mb-2">No content available for this template.</p>
//                     <p>The template system was unable to generate content for the selected document.</p>
//                     <p className="mt-2">Debug information:</p>
//                     <ul className="list-disc pl-5 mt-1">
//                       <li>PreviewContent: {JSON.stringify(previewContent)}</li>
//                       <li>Selected form: {getActiveDocumentForm() || "None"}</li>
//                     </ul>
//                     <p className="mt-2">Please check the browser console for detailed errors.</p>
//                   </div>
//                 )}
//               </div>
//               <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
//                 <button
//                   onClick={handlePrint}
//                   className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2"
//                 >
//                   <Printer className="h-4 w-4" />
//                   Print
//                 </button>
//                 <button
//                   onClick={() => setShowPreview(false)}
//                   className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Edit Form Modal */}
//         {showEditForm && activeDocument && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
//               <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700 dark:border-gray-700">
//                 <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
//                   <Edit className="h-5 w-5 mr-2" />
//                   Edit Form: {documents.find(d => d.id === activeDocument)?.name}
//                 </h3>
//                 <button
//                   onClick={() => setShowEditForm(false)}
//                   className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//               <div className="p-4 overflow-y-auto max-h-[calc(90vh-12rem)]">
//                 <div className="space-y-2">
//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Party Name:
//                     </label>
//                     <input
//                       type="text"
//                       value={editFormData.partyName || partyName}
//                       onChange={(e) => setEditFormData({ ...editFormData, partyName: e.target.value })}
//                       className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="e.g., Abha Gaur"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
//                       Address:
//                     </label>
//                     <textarea
//                       value={editFormData.address || address}
//                       onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
//                       className="w-full px-3 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       rows={2}
//                       placeholder="e.g., 35 Khurjey Wala Mohalla, Lashker, Gwalior, MADHYA PRADESH, INDIA, 474001"
//                     />
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Email:
//                       </label>
//                       <input
//                         type="email"
//                         value={editFormData.email || email}
//                         onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., example@gmail.com"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         GST Number:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.gstNumber || gstNumber}
//                         onChange={(e) => setEditFormData({ ...editFormData, gstNumber: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., 07AABCU9603R1ZV"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Partner Name:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.partnerName || partnerName}
//                         onChange={(e) => setEditFormData({ ...editFormData, partnerName: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., Raj Kumar Kushwah"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Firm Name:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.firmName || firmName}
//                         onChange={(e) => setEditFormData({ ...editFormData, firmName: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., Anshul Goods Carriers"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Assessment Year:
//                     </label>
//                     <select
//                       value={editFormData.assYear || assYear}
//                       onChange={(e) => setEditFormData({ ...editFormData, assYear: e.target.value })}
//                       className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option>2026 - 2027</option>
//                       <option>2025 - 2026</option>
//                       <option>2024 - 2025</option>
//                     </select>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         PAN Number:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.panNumber || panNumber}
//                         onChange={(e) => setEditFormData({ ...editFormData, panNumber: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., ABCDE1234F"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Ward Number:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.wardNumber || wardNumber}
//                         onChange={(e) => setEditFormData({ ...editFormData, wardNumber: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., Ward-1(1)"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Refund Amount:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.refundAmount || refundAmount}
//                         onChange={(e) => setEditFormData({ ...editFormData, refundAmount: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., ₹50,000"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         TDS Amount:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.tdsAmount || tdsAmount}
//                         onChange={(e) => setEditFormData({ ...editFormData, tdsAmount: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., ₹5,000"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Bank Name:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.bankName || bankName}
//                         onChange={(e) => setEditFormData({ ...editFormData, bankName: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., State Bank of India"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         Account Number:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.accountNumber || accountNumber}
//                         onChange={(e) => setEditFormData({ ...editFormData, accountNumber: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., 12345678901234"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                         IFSC Code:
//                       </label>
//                       <input
//                         type="text"
//                         value={editFormData.ifscCode || ifscCode}
//                         onChange={(e) => setEditFormData({ ...editFormData, ifscCode: e.target.value })}
//                         className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="e.g., SBIN0001234"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Place:
//                     </label>
//                     <input
//                       type="text"
//                       value={editFormData.place || place}
//                       onChange={(e) => setEditFormData({ ...editFormData, place: e.target.value })}
//                       className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="Enter place name"
//                     />
//                   </div>

//                   <div className="border-t border-slate-200 dark:border-gray-700 pt-4">
//                     <div className="flex justify-between items-center mb-3">
//                       <h4 className="text-xs font-medium text-slate-700 dark:text-slate-300">Template Content</h4>
//                       <div className="flex gap-2">
//                         {customTemplates[documents.find(d => d.id === activeDocument)?.name || ""] && (
//                           <span className="px-2 py-1 text-xs bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 rounded">
//                             Custom Template Active
//                           </span>
//                         )}
//                         <button
//                           onClick={() => setShowTemplateEditor(!showTemplateEditor)}
//                           className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-700 transition-colors"
//                         >
//                           {showTemplateEditor ? 'Hide Editor' : 'Edit Template'}
//                         </button>
//                       </div>
//                     </div>

//                     {showTemplateEditor && (
//                       <div>
//                         <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                           Edit Template Content:
//                         </label>
//                         <textarea
//                           value={editableTemplate}
//                           onChange={(e) => setEditableTemplate(e.target.value)}
//                           className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-xs"
//                           rows={10}
//                           placeholder="Edit your template content here..."
//                         />
//                         <div className="flex justify-between items-center mt-2">
//                           <p className="text-xs text-slate-500 dark:text-slate-400">
//                             Changes will be saved and persist for this form until reset.
//                           </p>
//                           {customTemplates[documents.find(d => d.id === activeDocument)?.name || ""] && (
//                             <button
//                               onClick={() => {
//                                 const formToReset = documents.find(d => d.id === activeDocument)?.name;
//                                 if (formToReset && confirm('Reset template to original? This will remove all custom changes.')) {
//                                   setCustomTemplates(prev => {
//                                     const newTemplates = { ...prev };
//                                     delete newTemplates[formToReset];
//                                     return newTemplates;
//                                   });
//                                   // Regenerate original template
//                                   if (hasTemplate(formToReset)) {
//                                     const formData = getFormData();
//                                     const generatedForm = generateFormContent(formToReset, formData);
//                                     if (generatedForm) {
//                                       setEditableTemplate(generatedForm.content);
//                                     }
//                                   }
//                                   showNotification('Template reset to original!', 'success');
//                                 }
//                               }}
//                               className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
//                             >
//                               Reset Template
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
//                 <button
//                   onClick={() => {
//                     if (showTemplateEditor && editableTemplate) {
//                       // Show preview with edited template
//                       setPreviewContent({
//                         title: documents.find(d => d.id === activeDocument)?.name || "Edited Form",
//                         content: editableTemplate
//                       });
//                       setShowPreview(true);
//                     }
//                   }}
//                   className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-2"
//                   disabled={!showTemplateEditor || !editableTemplate}
//                 >
//                   <Eye className="h-4 w-4" />
//                   Preview Template
//                 </button>
//                 <button
//                   onClick={handleSaveEdit}
//                   className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2"
//                 >
//                   <Save className="h-4 w-4" />
//                   Save Changes
//                 </button>
//                 <button
//                   onClick={() => setShowEditForm(false)}
//                   className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Multi-Email Dialog */}
//         {showMultiEmailDialog && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-hidden">
//               <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700 dark:border-gray-700">
//                 <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
//                   <Send className="h-5 w-5 mr-2" />
//                   Send Multiple Forms
//                 </h3>
//                 <button
//                   onClick={() => setShowMultiEmailDialog(false)}
//                   className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//               <div className="p-4 overflow-y-auto max-h-[calc(90vh-12rem)]">
//                 <div className="space-y-2">
//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Select Forms to Send:
//                     </label>
//                     <div className="space-y-2 max-h-40 overflow-y-auto border border-slate-200 dark:border-gray-700 rounded-md p-3">
//                       {documents.map((doc) => (
//                         <label key={doc.id} className="flex items-center space-x-2">
//                           <input
//                             type="checkbox"
//                             checked={selectedEmailDocuments.includes(doc.id)}
//                             onChange={(e) => {
//                               if (e.target.checked) {
//                                 setSelectedEmailDocuments([...selectedEmailDocuments, doc.id]);
//                               } else {
//                                 setSelectedEmailDocuments(selectedEmailDocuments.filter(id => id !== doc.id));
//                               }
//                             }}
//                             className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 rounded"
//                           />
//                           <span className="text-xs text-slate-700 dark:text-slate-300">{doc.name} ({doc.nature})</span>
//                         </label>
//                       ))}
//                     </div>
//                     <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
//                       <span>{selectedEmailDocuments.length} of {documents.length} selected</span>
//                       <div className="space-x-2">
//                         <button
//                           onClick={() => setSelectedEmailDocuments(documents.map(d => d.id))}
//                           className="text-blue-600 hover:text-blue-800"
//                         >
//                           Select All
//                         </button>
//                         <button
//                           onClick={() => setSelectedEmailDocuments([])}
//                           className="text-red-600 hover:text-red-800"
//                         >
//                           Clear All
//                         </button>
//                       </div>
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Email Address:
//                     </label>
//                     <input
//                       type="email"
//                       value={emailAddress}
//                       onChange={(e) => setEmailAddress(e.target.value)}
//                       className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="Enter recipient email address"
//                     />
//                   </div>

//                   <div className="text-xs text-slate-500 dark:text-slate-400 bg-blue-50 dark:bg-blue-900 p-3 rounded">
//                     📧 All selected forms will be combined into one email with clear separators between each form.
//                   </div>
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
//                 <button
//                   onClick={handleMultiEmailSend}
//                   className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-2"
//                   disabled={!emailAddress || selectedEmailDocuments.length === 0}
//                 >
//                   <Send className="h-4 w-4" />
//                   Send {selectedEmailDocuments.length} Forms
//                 </button>
//                 <button
//                   onClick={() => setShowMultiEmailDialog(false)}
//                   className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Email Dialog */}
//         {showEmailDialog && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
//               <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700 dark:border-gray-700">
//                 <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
//                   <Send className="h-5 w-5 mr-2" />
//                   Send Email
//                 </h3>
//                 <button
//                   onClick={() => setShowEmailDialog(false)}
//                   className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//               <div className="p-4">
//                 <div className="space-y-2">
//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Form to Send:
//                     </label>
//                     <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-gray-700 p-2 rounded">
//                       {documents.find(d => d.id === activeDocument)?.name}
//                     </p>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
//                       Email Address:
//                     </label>
//                     <input
//                       type="email"
//                       value={emailAddress}
//                       onChange={(e) => setEmailAddress(e.target.value)}
//                       className="w-full px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="Enter recipient email address"
//                     />
//                   </div>

//                   <div className="text-xs text-slate-500 dark:text-slate-400">
//                     Note: This will open your default email client with the form content pre-filled.
//                   </div>
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
//                 <button
//                   onClick={handleEmailSend}
//                   className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-2"
//                   disabled={!emailAddress}
//                 >
//                   <Send className="h-4 w-4" />
//                   Send Email
//                 </button>
//                 <button
//                   onClick={() => setShowEmailDialog(false)}
//                   className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Toast Notifications */}
//         <div className="fixed top-4 right-4 space-y-2 z-50">
//           {notifications.map((notification) => (
//             <div
//               key={notification.id}
//               className={`px-4 py-3 rounded-lg shadow-lg border-l-4 max-w-md transition-all duration-300 ${notification.type === 'success'
//                 ? 'bg-green-50 dark:bg-green-900 border-green-400 dark:border-green-600 text-green-800 dark:text-green-200'
//                 : notification.type === 'error'
//                   ? 'bg-red-50 dark:bg-red-900 border-red-400 dark:border-red-600 text-red-800 dark:text-red-200'
//                   : 'bg-blue-50 dark:bg-blue-900 border-blue-400 dark:border-blue-600 text-blue-800 dark:text-blue-200'
//                 }`}
//             >
//               <div className="flex items-center">
//                 <div className="flex-shrink-0">
//                   {notification.type === 'success' && (
//                     <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
//                       <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                     </svg>
//                   )}
//                   {notification.type === 'error' && (
//                     <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                       <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                     </svg>
//                   )}
//                   {notification.type === 'info' && (
//                     <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
//                       <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
//                     </svg>
//                   )}
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-xs font-medium">{notification.message}</p>
//                 </div>
//                 <div className="ml-auto pl-3">
//                   <button
//                     onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
//                     className="inline-flex text-gray-400 hover:text-gray-600"
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import React, { useMemo, useState } from "react";
import {
  FileText,
  Menu,
  X,
  Calculator,
  DollarSign,
  Eye,
  Printer,
  Edit,
  Trash2,
  Plus,
  Send,
  Save,
  Calendar,
} from "lucide-react";

import {
  formTemplates,
  generateFormContent,
  type FormData,
} from "../../lib/formtemplate_new";

interface Document {
  id: number;
  name: string;
  category: string;
  createdOn: string;
  nature: string;
  fileName: string;
  filedDate: string;
  assYear: string;
  software: string;
  dms: string;
}

interface PreviewContent {
  title: string;
  content: string;
}

interface FormCategories {
  [key: string]: string[];
}

// fallback templates holder
let customTemplates: Record<string, string> = {};

const hasTemplate = (formName: string): boolean => {
  if (!formName) return false;

  if (typeof formTemplates === "object" && formTemplates !== null && formName in formTemplates) {
    return true;
  }

  if (typeof customTemplates === "object" && customTemplates !== null && formName in customTemplates) {
    return true;
  }

  // fallback behavior: allow generation
  return true;
};

export default function EnhancedDepartmentalLetters() {
  const [selectedTab, setSelectedTab] = useState<"Tax" | "GST">("Tax");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [activeDocument, setActiveDocument] = useState<number | null>(null);
  const [selectedDocuments, setSelectedDocuments] = useState<number[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);

  const [showPreview, setShowPreview] = useState(false);
  const [previewContent, setPreviewContent] = useState<PreviewContent | null>(null);

  const [partyName, setPartyName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [assYear, setAssYear] = useState("2026 - 2027");
  const [gstNumber, setGstNumber] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [firmName, setFirmName] = useState("");
  const [place, setPlace] = useState("");

  const [creationDate, setCreationDate] = useState(new Date().toISOString().split("T")[0]);
  const [filedDate, setFiledDate] = useState("");

  const [showEditForm, setShowEditForm] = useState(false);
  const [editFormData, setEditFormData] = useState<FormData>({});
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);
  const [editableTemplate, setEditableTemplate] = useState("");

  const [localCustomTemplates, setCustomTemplates] = useState<Record<string, string>>(customTemplates);

  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [showMultiEmailDialog, setShowMultiEmailDialog] = useState(false);
  const [selectedEmailDocuments, setSelectedEmailDocuments] = useState<number[]>([]);
  const [emailAddress, setEmailAddress] = useState("");

  // extra fields
  const [panNumber, setPanNumber] = useState("");
  const [wardNumber, setWardNumber] = useState("");
  const [refundAmount, setRefundAmount] = useState("");
  const [tdsAmount, setTdsAmount] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");

  // Toasts
  const [notifications, setNotifications] = useState<
    Array<{ id: number; message: string; type: "success" | "error" | "info" }>
  >([]);

  const showNotification = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  const tabs = [
    { id: "Tax" as const, label: "Tax", icon: Calculator },
    { id: "GST" as const, label: "GST", icon: DollarSign },
  ];

  const getFormCategoriesForTab = (tabId: "Tax" | "GST"): FormCategories => {
    switch (tabId) {
      case "Tax":
        return {
          Refund: [
            "Income Tax Refund Application",
            "Excess Payment Refund",
            "Tax Credit Refund",
            "Advance Tax Refund",
          ],
          Assessment: [
            "Self Assessment Tax",
            "Regular Assessment",
            "Best Judgement Assessment",
            "Reassessment Application",
          ],
          Appeal: ["CIT(A) Appeal Filing", "ITAT Appeal", "High Court Appeal", "Supreme Court Appeal"],
          Penalty: [
            "Penalty Waiver Application",
            "Penalty Reduction Request",
            "Interest Waiver",
            "Late Filing Penalty",
          ],
          Rectification: [
            "Section 154 Application",
            "Error Correction Request",
            "Computational Error",
            "Clerical Mistake Correction",
          ],
          Compliance: [
            "Return Filing Extension",
            "Advance Tax Payment",
            "Tax Audit Report",
            "Transfer Pricing Documentation",
          ],
        };

      case "GST":
        return {
          GST_Registration: [
            "New GST Registration",
            "GST Registration Cancellation",
            "Amendment in Registration",
            "Voluntary Registration",
          ],
          GST_Returns: ["GSTR-1 Filing", "GSTR-3B Filing", "GSTR-9 Annual Return", "GSTR-4 Quarterly Return"],
          GST_Refund: ["Export Refund", "Input Tax Credit Refund", "Excess Payment Refund", "Zero Rated Supply Refund"],
          GST_Compliance: ["GST Audit", "GST Assessment", "Notice Reply", "Appeal Filing"],
          GST_Invoice: ["E-Invoice Generation", "E-Way Bill", "Invoice Correction", "Credit Note"],
        };

      default:
        return { General: ["General Application", "Miscellaneous Request", "Information Request"] };
    }
  };

  const formCategories = useMemo(() => getFormCategoriesForTab(selectedTab), [selectedTab]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? "" : category));
  };

  const getActiveDocumentForm = () => {
    if (!activeDocument) return null;
    const doc = documents.find((d) => d.id === activeDocument);
    return doc?.name || null;
  };

  const getFormData = (): FormData => {
    return {
      gstNumber: editFormData.gstNumber || gstNumber,
      partnerName: editFormData.partnerName || partnerName,
      firmName: editFormData.firmName || firmName,
      partyName: editFormData.partyName || partyName,
      address: editFormData.address || address,
      email: editFormData.email || email,
      assYear: editFormData.assYear || assYear,

      panNumber: editFormData.panNumber || panNumber,
      refundAmount: editFormData.refundAmount || refundAmount,
      refundReason: editFormData.refundReason || "",
      place: editFormData.place || place,
      wardNumber: editFormData.wardNumber || wardNumber,
      tdsAmount: editFormData.tdsAmount || tdsAmount,
      bankName: editFormData.bankName || bankName,
      accountNumber: editFormData.accountNumber || accountNumber,
      ifscCode: editFormData.ifscCode || ifscCode,

      currentDate: new Date(creationDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    };
  };

  const generateCustomFormContent = (formName: string, data: FormData) => {
    if (!formName) return { title: "Error", content: "No form name provided" };

    // custom template
    if (localCustomTemplates[formName]) {
      return { title: formName, content: localCustomTemplates[formName] };
    }

    // direct template
    if (typeof formTemplates === "object" && formTemplates !== null && formName in formTemplates) {
      try {
        const t: any = (formTemplates as any)[formName];
        if (typeof t?.generateContent === "function") {
          const content = t.generateContent(data);
          return { title: t.title || formName, content };
        }
      } catch {
        // ignore and fallback
      }
    }

    // generator function
    try {
      if (typeof generateFormContent === "function") {
        const res = generateFormContent(formName, data);
        if (res) return res;
      }
    } catch {
      // ignore and fallback
    }

    // fallback template
    const formattedDate = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    let fallback = `======================================
${formName.toUpperCase()}
======================================

Date: ${data.currentDate || formattedDate}

To,
${data.partyName || "Party Name"}
${data.address || "Address"}

Subject: ${formName}

Dear ${data.partyName || "Sir/Madam"},

This is regarding ${formName}. Please find the details below:

`;

    if (data.assYear) fallback += `Assessment Year: ${data.assYear}\n`;
    if (data.panNumber) fallback += `PAN: ${data.panNumber}\n`;
    if (data.gstNumber) fallback += `GST Number: ${data.gstNumber}\n`;
    if (data.refundAmount) fallback += `Refund Amount: ${data.refundAmount}\n`;
    if (data.tdsAmount) fallback += `TDS Amount: ${data.tdsAmount}\n`;
    if (data.wardNumber) fallback += `Ward Number: ${data.wardNumber}\n`;

    fallback += `

Please let us know if you require any additional information.

Yours Sincerely,
${data.firmName || "Your Firm Name"}
${data.place || "Place"}
`;

    return { title: formName, content: fallback };
  };

  const handleFormSelect = (form: string) => {
    if (!selectedCategory) {
      showNotification("Please select a category first", "error");
      return;
    }

    const exists = documents.some((d) => d.name === form && d.category === selectedCategory);
    if (exists) {
      showNotification(`"${form}" already exists in Documents List!`, "error");
      return;
    }

    const newDoc: Document = {
      id: Date.now(),
      name: form,
      category: selectedCategory,
      createdOn: new Date(creationDate).toLocaleDateString(),
      nature: selectedCategory,
      fileName: `${form.replace(/\s+/g, "_")}.pdf`,
      filedDate: filedDate ? new Date(filedDate).toLocaleDateString() : "",
      assYear,
      software: "CompuTax",
      dms: "Pending",
    };

    setDocuments((prev) => [...prev, newDoc]);
    setActiveDocument(newDoc.id);
    setSelectedDocuments([newDoc.id]);

    showNotification(`"${form}" added to Documents List!`, "success");
  };

  const handleDelete = (docId: number) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
    setSelectedDocuments((prev) => prev.filter((id) => id !== docId));
    if (activeDocument === docId) setActiveDocument(null);
  };

  // ===== Operations (same functionality) =====

  const handleCreate = () => {
    const formToUse = getActiveDocumentForm();
    if (formToUse && hasTemplate(formToUse)) {
      const data = getFormData();
      generateCustomFormContent(formToUse, data);
      showNotification(`Form "${formToUse}" created successfully!`, "success");
    } else {
      showNotification("Please select a document first or template not available", "error");
    }
  };

  const handlePreview = () => {
    const formToUse = getActiveDocumentForm();
    if (!formToUse) {
      showNotification("Please select a document first", "error");
      return;
    }

    try {
      const data = getFormData();
      const generated = generateCustomFormContent(formToUse, data);

      setPreviewContent(
        generated?.content
          ? generated
          : {
              title: formToUse,
              content: `No template content could be generated for "${formToUse}".\n\nPlease check console for details.`,
            }
      );
      setShowPreview(true);
    } catch (e: any) {
      setPreviewContent({
        title: formToUse,
        content: `Error generating preview for "${formToUse}".\n\nError: ${e?.message || String(e)}`,
      });
      setShowPreview(true);
      showNotification("Error generating template, using fallback", "error");
    }
  };

  const handlePrint = () => {
    const formToUse = getActiveDocumentForm();
    if (!formToUse) {
      showNotification("Please select a document first", "error");
      return;
    }

    const data = getFormData();
    const generated = generateCustomFormContent(formToUse, data);

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${generated.title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
            h1 { text-align: center; margin-bottom: 24px; }
            pre { white-space: pre-wrap; font-family: Arial, sans-serif; font-size: 13px; }
          </style>
        </head>
        <body>
          <h1>${generated.title}</h1>
          <pre>${generated.content}</pre>
          <script>window.print(); window.close();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleEdit = () => {
    const formToUse = getActiveDocumentForm();
    if (!formToUse) {
      showNotification("Please select a document first", "error");
      return;
    }

    const current: FormData = {
      gstNumber: gstNumber || "",
      partnerName: partnerName || "",
      firmName: firmName || "",
      partyName: partyName || "",
      address: address || "",
      email: email || "",
      assYear,
      panNumber: panNumber || "",
      refundAmount: refundAmount || "",
      refundReason: "",
      place: place || "",
      wardNumber: wardNumber || "",
      tdsAmount: tdsAmount || "",
      bankName: bankName || "",
      accountNumber: accountNumber || "",
      ifscCode: ifscCode || "",
      currentDate: new Date(creationDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    };

    setEditFormData(current);

    const generated = generateCustomFormContent(formToUse, current);
    setEditableTemplate(generated?.content || "");
    setShowEditForm(true);
  };

  const handleSaveEdit = () => {
    const formToUse = getActiveDocumentForm();

    if (showTemplateEditor && editableTemplate && formToUse) {
      const updated = { ...localCustomTemplates, [formToUse]: editableTemplate };
      setCustomTemplates(updated);
      customTemplates = updated;
    }

    if (editFormData.partyName !== undefined) setPartyName(editFormData.partyName);
    if (editFormData.address !== undefined) setAddress(editFormData.address);
    if (editFormData.email !== undefined) setEmail(editFormData.email);
    if (editFormData.gstNumber !== undefined) setGstNumber(editFormData.gstNumber);
    if (editFormData.partnerName !== undefined) setPartnerName(editFormData.partnerName);
    if (editFormData.firmName !== undefined) setFirmName(editFormData.firmName);
    if (editFormData.assYear !== undefined) setAssYear(editFormData.assYear);
    if (editFormData.place !== undefined) setPlace(editFormData.place);
    if (editFormData.panNumber !== undefined) setPanNumber(editFormData.panNumber);
    if (editFormData.wardNumber !== undefined) setWardNumber(editFormData.wardNumber);
    if (editFormData.refundAmount !== undefined) setRefundAmount(editFormData.refundAmount);
    if (editFormData.tdsAmount !== undefined) setTdsAmount(editFormData.tdsAmount);
    if (editFormData.bankName !== undefined) setBankName(editFormData.bankName);
    if (editFormData.accountNumber !== undefined) setAccountNumber(editFormData.accountNumber);
    if (editFormData.ifscCode !== undefined) setIfscCode(editFormData.ifscCode);

    setShowEditForm(false);
    setShowTemplateEditor(false);

    showNotification(
      showTemplateEditor && editableTemplate && formToUse
        ? "Form data and template content updated successfully!"
        : "Form data updated successfully!",
      "success"
    );
  };

  const handleSendMail = () => {
    if (documents.length === 0) {
      showNotification("No documents available to send", "error");
      return;
    }

    if (documents.length === 1) {
      setEmailAddress(email || "example@gmail.com");
      setShowEmailDialog(true);
      return;
    }

    const choice = confirm(
      `You have ${documents.length} documents. Do you want to:\n\n✓ OK - Send MULTIPLE documents in one email\n✗ Cancel - Send only the SELECTED document`
    );

    if (choice) {
      setSelectedEmailDocuments(documents.map((d) => d.id));
      setEmailAddress(email || "example@gmail.com");
      setShowMultiEmailDialog(true);
      return;
    }

    if (!activeDocument) {
      showNotification("Please select a document first", "error");
      return;
    }

    setEmailAddress(email || "example@gmail.com");
    setShowEmailDialog(true);
  };

  const handleEmailSend = () => {
    const formToUse = getActiveDocumentForm();
    if (!formToUse || !emailAddress) {
      showNotification("Please provide a valid email address", "error");
      return;
    }

    const data = { ...getFormData(), email: emailAddress };
    const generated = generateCustomFormContent(formToUse, data);

    const subject = encodeURIComponent(generated.title);
    const body = encodeURIComponent(`Please find the ${generated.title} below:\n\n${generated.content}`);
    window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`);

    showNotification(`Email prepared for ${emailAddress}. Your default email client should open.`, "success");
    setShowEmailDialog(false);
  };

  const handleMultiEmailSend = () => {
    if (selectedEmailDocuments.length === 0 || !emailAddress) {
      showNotification("Please select documents and provide an email address", "error");
      return;
    }

    const data = { ...getFormData(), email: emailAddress };

    let combined = "";
    const titles: string[] = [];

    selectedEmailDocuments.forEach((docId, idx) => {
      const doc = documents.find((d) => d.id === docId);
      if (!doc) return;

      const generated = generateCustomFormContent(doc.name, data);
      titles.push(generated.title);

      combined += `\n\n${"=".repeat(60)}\n`;
      combined += `${idx + 1}. ${generated.title}\n`;
      combined += `${"=".repeat(60)}\n\n`;
      combined += generated.content;
    });

    const subject = encodeURIComponent(`Multiple Forms: ${titles.join(", ")}`);
    const body = encodeURIComponent(`Please find the following ${selectedEmailDocuments.length} forms below:\n${combined}`);
    window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`);

    showNotification(
      `Email with ${selectedEmailDocuments.length} forms prepared for ${emailAddress}. Your default email client should open.`,
      "success"
    );

    setShowMultiEmailDialog(false);
    setSelectedEmailDocuments([]);
  };

  // ===== Header Toolbar Buttons (new placement) =====
  const opDisabled = !activeDocument;
  const toolbarBtnBase =
    "h-9 px-2.5 rounded-md border text-xs font-medium inline-flex items-center gap-1.5 transition-all select-none";
  const toolbarBtnDisabled = "opacity-50 cursor-not-allowed";
  const toolbarRow =
    "flex flex-wrap items-center justify-end gap-2";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white border-slate-200 dark:border-gray-700 sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-gray-900/90 border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between gap-3 py-3">
            {/* Left: Title */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="bg-blue-600/10 p-2 rounded-lg shrink-0">
                <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="leading-tight min-w-0">
                <h1 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white tracking-wide truncate">
                  Departmental Letter
                </h1>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  CompuTax Management System
                </p>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-700 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Right: Tabs + Toolbar */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Tabs */}
              <nav className="flex items-center gap-2 bg-slate-100 dark:bg-gray-800 p-1 rounded-lg">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = selectedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedTab(tab.id)}
                      className={[
                        "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                        active
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-gray-700",
                      ].join(" ")}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>

              {/* Compact Toolbar (same functions, now in header) */}
              <div className={toolbarRow}>
                <button
                  onClick={handleCreate}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Plus className="h-4 w-4" /> C. Create
                </button>

                <button
                  onClick={handlePrint}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Printer className="h-4 w-4" /> P. Print
                </button>

                <button
                  onClick={handlePreview}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/30",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Eye className="h-4 w-4" /> V. Preview
                </button>

                <button
                  onClick={handleEdit}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/30",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Edit className="h-4 w-4" /> E. Edit
                </button>

                <button
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/30",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                  onClick={() => {
                    if (!activeDocument) return;
                    const ok = confirm("Delete selected document?");
                    if (!ok) return;
                    handleDelete(activeDocument);
                    showNotification("Document deleted successfully", "success");
                  }}
                >
                  <Trash2 className="h-4 w-4" /> D. Delete
                </button>

                <button
                  onClick={handleSendMail}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Send className="h-4 w-4" /> S. Send Mail
                </button>

                <button
                  className={[toolbarBtnBase, "bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-gray-700"].join(" ")}
                  onClick={() => showNotification("Exit clicked", "info")}
                >
                  X. Exit
                </button>

                <button
                  className={[toolbarBtnBase, "bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-gray-700"].join(" ")}
                  onClick={() => showNotification("Login clicked", "info")}
                >
                  L. Login
                </button>
              </div>
            </div>
          </div>

          {/* Mobile: Tabs + Toolbar (stacked, no UI jump) */}
          {isMobileMenuOpen && (
            <div className="lg:hidden pb-3 border-t border-slate-200 dark:border-gray-700 pt-3 space-y-3">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = selectedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setSelectedTab(tab.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={[
                        "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                        active
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-gray-700",
                      ].join(" ")}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                <button onClick={handleCreate} disabled={opDisabled} className={[toolbarBtnBase, "bg-green-50 border-green-200 text-green-700", opDisabled ? toolbarBtnDisabled : ""].join(" ")}>
                  <Plus className="h-4 w-4" /> Create
                </button>
                <button onClick={handlePrint} disabled={opDisabled} className={[toolbarBtnBase, "bg-blue-50 border-blue-200 text-blue-700", opDisabled ? toolbarBtnDisabled : ""].join(" ")}>
                  <Printer className="h-4 w-4" /> Print
                </button>
                <button onClick={handlePreview} disabled={opDisabled} className={[toolbarBtnBase, "bg-purple-50 border-purple-200 text-purple-700", opDisabled ? toolbarBtnDisabled : ""].join(" ")}>
                  <Eye className="h-4 w-4" /> Preview
                </button>
                <button onClick={handleEdit} disabled={opDisabled} className={[toolbarBtnBase, "bg-orange-50 border-orange-200 text-orange-700", opDisabled ? toolbarBtnDisabled : ""].join(" ")}>
                  <Edit className="h-4 w-4" /> Edit
                </button>
                <button
                  disabled={opDisabled}
                  className={[toolbarBtnBase, "bg-red-50 border-red-200 text-red-700", opDisabled ? toolbarBtnDisabled : ""].join(" ")}
                  onClick={() => {
                    if (!activeDocument) return;
                    const ok = confirm("Delete selected document?");
                    if (!ok) return;
                    handleDelete(activeDocument);
                    showNotification("Document deleted successfully", "success");
                  }}
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
                <button onClick={handleSendMail} disabled={opDisabled} className={[toolbarBtnBase, "bg-emerald-50 border-emerald-200 text-emerald-700", opDisabled ? toolbarBtnDisabled : ""].join(" ")}>
                  <Send className="h-4 w-4" /> Mail
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3">
        {/* Category + Forms (NO huge gap, fixed height, stable) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-3 items-start">
          {/* LEFT: Categories */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-slate-200 dark:border-gray-700 px-3 py-2">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-white">Form Categories</h2>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory("")}
                  className="text-[11px] px-2 py-1 rounded-md bg-slate-100 dark:bg-gray-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-gray-600"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1">
              {Object.keys(formCategories).map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => handleCategorySelect(category)}
                    className={[
                      "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
                      active
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-slate-50 dark:bg-gray-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-gray-600 hover:bg-slate-100 dark:hover:bg-gray-600",
                    ].join(" ")}
                  >
                    <span className="whitespace-nowrap">{category.replace(/_/g, " ")}</span>
                    <span
                      className={[
                        "px-2 py-0.5 rounded-full text-[11px]",
                        active
                          ? "bg-white/20 text-white"
                          : "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300",
                      ].join(" ")}
                    >
                      {formCategories[category]?.length || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Forms list (fixed height + scroll, no weird expansion) */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-slate-200 dark:border-gray-700 px-3 py-2">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">
                  {selectedCategory ? `${selectedCategory.replace(/_/g, " ")} Forms` : "Select a category"}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {selectedCategory ? "Click to add in Documents List" : "Forms will appear here"}
                </p>
              </div>

              {selectedCategory && (
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-md">
                    {formCategories[selectedCategory]?.length || 0} available
                  </span>
                  <span className="bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 px-2 py-1 rounded-md">
                    {documents.filter((d) => d.category === selectedCategory).length} created
                  </span>
                </div>
              )}
            </div>

            {!selectedCategory ? (
              <div className="h-[120px] border border-dashed border-slate-200 dark:border-gray-700 rounded-lg flex items-center justify-center text-center px-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">👈 Choose a category to view forms</p>
              </div>
            ) : (
              <div className="h-[180px] overflow-y-auto border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-700 rounded-lg">
                {formCategories[selectedCategory]?.map((form) => {
                  const isCreated = documents.some((d) => d.name === form && d.category === selectedCategory);
                  return (
                    <button
                      key={form}
                      onClick={() => handleFormSelect(form)}
                      className={[
                        "w-full px-3 py-2 text-left text-xs border-b border-slate-200/70 dark:border-gray-600 last:border-b-0 transition-colors",
                        isCreated
                          ? "bg-green-50/60 dark:bg-green-900/20"
                          : "hover:bg-white/60 dark:hover:bg-gray-600/40",
                      ].join(" ")}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={[
                            "truncate",
                            isCreated ? "text-green-700 dark:text-green-300 font-medium" : "text-slate-700 dark:text-slate-200",
                          ].join(" ")}
                        >
                          {form} {isCreated && <span className="ml-2 text-[11px]">✓</span>}
                        </span>

                        <span
                          className={[
                            "shrink-0 text-[11px] px-2 py-1 rounded-md",
                            isCreated
                              ? "bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300"
                              : "bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300",
                          ].join(" ")}
                        >
                          {isCreated ? "Created" : "Add"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Main Content: Party + Documents List */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-3">
          {/* Left Panel */}
          <div className="space-y-3">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-slate-200 dark:border-gray-700 p-4">
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Party Name:</span>
                  <input
                    value={partyName}
                    onChange={(e) => setPartyName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Abha Gaur"
                  />
                </div>

                <div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Address:</span>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={2}
                    className="mt-1 w-full px-3 py-2 text-sm resize-none border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 35 Khurjey Wala Mohalla..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Email:</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., example@gmail.com"
                    />
                  </div>

                  <div>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">GST Number:</span>
                    <input
                      value={gstNumber}
                      onChange={(e) => setGstNumber(e.target.value)}
                      className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 07AABCU9603R1ZV"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Partner Name:</span>
                    <input
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Raj Kumar Kushwah"
                    />
                  </div>

                  <div>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Firm Name:</span>
                    <input
                      value={firmName}
                      onChange={(e) => setFirmName(e.target.value)}
                      className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Anshul Goods Carriers"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Place:</span>
                  <input
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Fatehpur"
                  />
                </div>

                <div className="mt-1 flex justify-end">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <label className="text-xs font-medium text-blue-600 dark:text-blue-400">Ass. Year:</label>
                    <select
                      value={assYear}
                      onChange={(e) => setAssYear(e.target.value)}
                      className="px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    >
                      <option>2026 - 2027</option>
                      <option>2025 - 2026</option>
                      <option>2024 - 2025</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* (Optional) Additional left card placeholder (kept as your structure) */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-slate-200 dark:border-gray-700 p-4">
              {/* keep for future */}
            </div>
          </div>

          {/* Right Panel: Documents List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
            <div className="bg-blue-600 text-white text-center py-2">
              <h2 className="text-lg font-bold">Documents List</h2>
            </div>

            {documents.length > 0 && (
              <div className="p-4 border-b border-slate-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Select Document to Work With:
                  </label>

                  <select
                    value={activeDocument || ""}
                    onChange={(e) => {
                      const docId = e.target.value ? parseInt(e.target.value) : null;
                      setActiveDocument(docId);
                      if (docId) setSelectedDocuments([docId]);
                      else setSelectedDocuments([]);
                    }}
                    className="flex-1 px-2 py-1 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                  >
                    <option value="">-- Select a document --</option>
                    {documents.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.nature}) - {doc.createdOn}
                      </option>
                    ))}
                  </select>

                  {activeDocument && (
                    <button
                      onClick={() => {
                        setActiveDocument(null);
                        setSelectedDocuments([]);
                      }}
                      className="px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-xs"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {activeDocument && (
                  <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs text-green-800">
                    ✓ Selected: {documents.find((d) => d.id === activeDocument)?.name} - Ready for operations
                  </div>
                )}
              </div>
            )}

            <div className="p-3">
              <div className="border border-slate-200 dark:border-gray-700 rounded-md overflow-hidden">
                <div className="bg-blue-50 dark:bg-gray-700 grid grid-cols-9 gap-1 px-2 py-2 text-xs font-semibold items-center text-center text-slate-900 dark:text-white border-b border-slate-200 dark:border-gray-700">
                  <div>Select</div>
                  <div>Created on</div>
                  <div>Nature</div>
                  <div>File Name</div>
                  <div>Filed Date</div>
                  <div>A.Y.</div>
                  <div>Software</div>
                  <div>DMS</div>
                  <div>Actions</div>
                </div>

                <div className="max-h-56 overflow-y-auto">
                  {documents.length === 0 ? (
                    <div className="h-40 bg-slate-50 dark:bg-gray-700 flex items-center justify-center">
                      <p className="text-slate-500 dark:text-slate-400 text-xs">
                        No documents available. Create documents by selecting from Form Categories.
                      </p>
                    </div>
                  ) : (
                    documents.map((doc) => (
                      <div
                        key={doc.id}
                        className={[
                          "grid grid-cols-9 gap-1 p-3 text-xs border-b border-slate-100 dark:border-gray-600 transition-colors",
                          activeDocument === doc.id
                            ? "bg-blue-100 dark:bg-blue-800/40 border-blue-300 dark:border-blue-600"
                            : "hover:bg-slate-50 dark:hover:bg-gray-700",
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-center">
                          <input
                            type="radio"
                            name="selectedDocument"
                            checked={activeDocument === doc.id}
                            onChange={() => {
                              setActiveDocument(doc.id);
                              setSelectedDocuments([doc.id]);
                            }}
                            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                        </div>

                        <div>{doc.createdOn}</div>
                        <div>{doc.nature}</div>

                        <div className="truncate" title={doc.fileName}>
                          {doc.fileName}
                          {activeDocument === doc.id && (
                            <span className="ml-1 bg-green-500 text-white px-1 rounded text-[10px]">Active</span>
                          )}
                        </div>

                        <div>{doc.filedDate || "-"}</div>
                        <div>{doc.assYear}</div>
                        <div>{doc.software}</div>
                        <div>{doc.dms}</div>

                        <div onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleDelete(doc.id)}
                            className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                            title="Delete"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Bottom Controls */}
              <div className="p-2 border-t border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-700 mt-3 rounded-md">
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-700 dark:text-slate-300">Letters Creation Date:</span>
                    <input
                      type="date"
                      value={creationDate}
                      onChange={(e) => setCreationDate(e.target.value)}
                      className="px-2 py-1 border border-slate-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800"
                    />
                    <button
                      onClick={() => {
                        if (!activeDocument) {
                          showNotification("Please select a document first!", "error");
                          return;
                        }
                        setDocuments((prev) =>
                          prev.map((d) =>
                            d.id === activeDocument ? { ...d, createdOn: new Date(creationDate).toLocaleDateString() } : d
                          )
                        );
                        const name = documents.find((d) => d.id === activeDocument)?.name;
                        showNotification(`Creation date updated for "${name}"!`, "success");
                      }}
                      className={[
                        "px-3 py-1 rounded transition-colors",
                        activeDocument ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-400 text-gray-600 cursor-not-allowed",
                      ].join(" ")}
                      disabled={!activeDocument}
                    >
                      U. Update
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-700 dark:text-slate-300">Letters Filing Date:</span>
                    <input
                      type="date"
                      value={filedDate}
                      onChange={(e) => setFiledDate(e.target.value)}
                      className="px-2 py-1 border border-slate-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800"
                    />
                    <button
                      onClick={() => {
                        if (!filedDate) {
                          showNotification("Please select a filing date first!", "error");
                          return;
                        }
                        if (!activeDocument) {
                          showNotification("Please select a document first!", "error");
                          return;
                        }
                        setDocuments((prev) =>
                          prev.map((d) =>
                            d.id === activeDocument ? { ...d, filedDate: new Date(filedDate).toLocaleDateString() } : d
                          )
                        );
                        const name = documents.find((d) => d.id === activeDocument)?.name;
                        showNotification(`Filed date updated for "${name}"!`, "success");
                      }}
                      className={[
                        "px-3 py-1 rounded transition-colors",
                        activeDocument && filedDate
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-gray-400 text-gray-600 cursor-not-allowed",
                      ].join(" ")}
                      disabled={!activeDocument || !filedDate}
                    >
                      F. Filed
                    </button>
                  </div>
                </div>

                <h3 className="text-center font-bold text-slate-900 dark:text-white my-3">Letters</h3>

                {!activeDocument && documents.length > 0 && (
                  <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                    <p className="text-xs text-yellow-800">
                      ⚠️ Please select a document from the dropdown or table above to enable operations
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-center gap-2">
                  <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    Y. PDF for uploading to IT Portal
                  </button>
                  <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    M. Computation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {previewContent?.title || "Document Preview"}
              </h3>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto max-h-[calc(90vh-8rem)]">
              {previewContent?.content ? (
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-900 dark:text-white">
                  {previewContent.content}
                </pre>
              ) : (
                <div className="bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-200 p-4 rounded-md">
                  <p className="font-bold mb-2">No content available for this template.</p>
                  <p>The template system was unable to generate content for the selected document.</p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Printer className="h-4 w-4" /> Print
              </button>
              <button
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditForm && activeDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
                <Edit className="h-5 w-5 mr-2" /> Edit Form: {documents.find((d) => d.id === activeDocument)?.name}
              </h3>
              <button
                onClick={() => setShowEditForm(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto max-h-[calc(90vh-12rem)]">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Party Name:</label>
                  <input
                    type="text"
                    value={editFormData.partyName || partyName}
                    onChange={(e) => setEditFormData({ ...editFormData, partyName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    placeholder="e.g., Abha Gaur"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Address:</label>
                  <textarea
                    value={editFormData.address || address}
                    onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    rows={2}
                    placeholder="e.g., 35 Khurjey Wala Mohalla, Gwalior..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Email:</label>
                    <input
                      type="email"
                      value={editFormData.email || email}
                      onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., example@gmail.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">GST Number:</label>
                    <input
                      type="text"
                      value={editFormData.gstNumber || gstNumber}
                      onChange={(e) => setEditFormData({ ...editFormData, gstNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., 07AABCU9603R1ZV"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Partner Name:</label>
                    <input
                      type="text"
                      value={editFormData.partnerName || partnerName}
                      onChange={(e) => setEditFormData({ ...editFormData, partnerName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., Raj Kumar Kushwah"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Firm Name:</label>
                    <input
                      type="text"
                      value={editFormData.firmName || firmName}
                      onChange={(e) => setEditFormData({ ...editFormData, firmName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., Anshul Goods Carriers"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Assessment Year:</label>
                  <select
                    value={editFormData.assYear || assYear}
                    onChange={(e) => setEditFormData({ ...editFormData, assYear: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                  >
                    <option>2026 - 2027</option>
                    <option>2025 - 2026</option>
                    <option>2024 - 2025</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">PAN Number:</label>
                    <input
                      type="text"
                      value={editFormData.panNumber || panNumber}
                      onChange={(e) => setEditFormData({ ...editFormData, panNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., ABCDE1234F"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Ward Number:</label>
                    <input
                      type="text"
                      value={editFormData.wardNumber || wardNumber}
                      onChange={(e) => setEditFormData({ ...editFormData, wardNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., Ward-1(1)"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Refund Amount:</label>
                    <input
                      type="text"
                      value={editFormData.refundAmount || refundAmount}
                      onChange={(e) => setEditFormData({ ...editFormData, refundAmount: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., ₹50,000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">TDS Amount:</label>
                    <input
                      type="text"
                      value={editFormData.tdsAmount || tdsAmount}
                      onChange={(e) => setEditFormData({ ...editFormData, tdsAmount: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., ₹5,000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Bank Name:</label>
                    <input
                      type="text"
                      value={editFormData.bankName || bankName}
                      onChange={(e) => setEditFormData({ ...editFormData, bankName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., State Bank of India"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Account Number:</label>
                    <input
                      type="text"
                      value={editFormData.accountNumber || accountNumber}
                      onChange={(e) => setEditFormData({ ...editFormData, accountNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., 12345678901234"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">IFSC Code:</label>
                    <input
                      type="text"
                      value={editFormData.ifscCode || ifscCode}
                      onChange={(e) => setEditFormData({ ...editFormData, ifscCode: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., SBIN0001234"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Place:</label>
                  <input
                    type="text"
                    value={editFormData.place || place}
                    onChange={(e) => setEditFormData({ ...editFormData, place: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    placeholder="Enter place name"
                  />
                </div>

                {/* Template Editor */}
                <div className="border-t border-slate-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-medium text-slate-700 dark:text-slate-300">Template Content</h4>
                    <div className="flex gap-2">
                      {customTemplates[documents.find((d) => d.id === activeDocument)?.name || ""] && (
                        <span className="px-2 py-1 text-xs bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 rounded">
                          Custom Template Active
                        </span>
                      )}
                      <button
                        onClick={() => setShowTemplateEditor(!showTemplateEditor)}
                        className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-700 transition-colors"
                      >
                        {showTemplateEditor ? "Hide Editor" : "Edit Template"}
                      </button>
                    </div>
                  </div>

                  {showTemplateEditor && (
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Edit Template Content:
                      </label>
                      <textarea
                        value={editableTemplate}
                        onChange={(e) => setEditableTemplate(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-xs bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                        rows={10}
                        placeholder="Edit your template content here..."
                      />
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Changes will be saved and persist for this form until reset.
                        </p>

                        {customTemplates[documents.find((d) => d.id === activeDocument)?.name || ""] && (
                          <button
                            onClick={() => {
                              const formToReset = documents.find((d) => d.id === activeDocument)?.name;
                              if (!formToReset) return;
                              if (!confirm("Reset template to original? This will remove all custom changes.")) return;

                              setCustomTemplates((prev) => {
                                const next = { ...prev };
                                delete next[formToReset];
                                customTemplates = next;
                                return next;
                              });

                              const data = getFormData();
                              const gen = generateFormContent(formToReset, data);
                              if (gen?.content) setEditableTemplate(gen.content);

                              showNotification("Template reset to original!", "success");
                            }}
                            className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                          >
                            Reset Template
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
              <button
                onClick={() => {
                  if (showTemplateEditor && editableTemplate) {
                    setPreviewContent({
                      title: documents.find((d) => d.id === activeDocument)?.name || "Edited Form",
                      content: editableTemplate,
                    });
                    setShowPreview(true);
                  }
                }}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!showTemplateEditor || !editableTemplate}
              >
                <Eye className="h-4 w-4" /> Preview Template
              </button>

              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Save className="h-4 w-4" /> Save Changes
              </button>

              <button
                onClick={() => setShowEditForm(false)}
                className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Email Dialog */}
      {showMultiEmailDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
                <Send className="h-5 w-5 mr-2" /> Send Multiple Forms
              </h3>
              <button
                onClick={() => setShowMultiEmailDialog(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto max-h-[calc(90vh-12rem)]">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Select Forms to Send:
                  </label>

                  <div className="space-y-2 max-h-40 overflow-y-auto border border-slate-200 dark:border-gray-700 rounded-md p-3">
                    {documents.map((doc) => (
                      <label key={doc.id} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={selectedEmailDocuments.includes(doc.id)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedEmailDocuments((p) => [...p, doc.id]);
                            else setSelectedEmailDocuments((p) => p.filter((id) => id !== doc.id));
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 rounded"
                        />
                        <span className="text-xs text-slate-700 dark:text-slate-300">
                          {doc.name} ({doc.nature})
                        </span>
                      </label>
                    ))}
                  </div>

                  <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {selectedEmailDocuments.length} of {documents.length} selected
                    </span>
                    <div className="space-x-2">
                      <button
                        onClick={() => setSelectedEmailDocuments(documents.map((d) => d.id))}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Select All
                      </button>
                      <button onClick={() => setSelectedEmailDocuments([])} className="text-red-600 hover:text-red-800">
                        Clear All
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email Address:
                  </label>
                  <input
                    type="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    placeholder="Enter recipient email address"
                  />
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 bg-blue-50 dark:bg-blue-900 p-3 rounded">
                  📧 All selected forms will be combined into one email with clear separators between each form.
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
              <button
                onClick={handleMultiEmailSend}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!emailAddress || selectedEmailDocuments.length === 0}
              >
                <Send className="h-4 w-4" /> Send {selectedEmailDocuments.length} Forms
              </button>
              <button
                onClick={() => setShowMultiEmailDialog(false)}
                className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Single Email Dialog */}
      {showEmailDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
                <Send className="h-5 w-5 mr-2" /> Send Email
              </h3>
              <button
                onClick={() => setShowEmailDialog(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Form to Send:
                  </label>
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-gray-700 p-2 rounded">
                    {documents.find((d) => d.id === activeDocument)?.name}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email Address:
                  </label>
                  <input
                    type="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    placeholder="Enter recipient email address"
                  />
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Note: This will open your default email client with the form content pre-filled.
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
              <button
                onClick={handleEmailSend}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!emailAddress}
              >
                <Send className="h-4 w-4" /> Send Email
              </button>
              <button
                onClick={() => setShowEmailDialog(false)}
                className="px-4 py-2 border border-slate-300 dark:border-gray-600 rounded hover:bg-slate-50 dark:hover:bg-gray-600 dark:bg-gray-700 text-slate-700 dark:text-slate-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={[
              "px-4 py-3 rounded-lg shadow-lg border-l-4 max-w-md transition-all duration-300",
              n.type === "success"
                ? "bg-green-50 dark:bg-green-900 border-green-400 dark:border-green-600 text-green-800 dark:text-green-200"
                : n.type === "error"
                ? "bg-red-50 dark:bg-red-900 border-red-400 dark:border-red-600 text-red-800 dark:text-red-200"
                : "bg-blue-50 dark:bg-blue-900 border-blue-400 dark:border-blue-600 text-blue-800 dark:text-blue-200",
            ].join(" ")}
          >
            <div className="flex items-center">
              <div className="ml-1">
                <p className="text-xs font-medium">{n.message}</p>
              </div>
              <div className="ml-auto pl-3">
                <button
                  onClick={() => setNotifications((prev) => prev.filter((x) => x.id !== n.id))}
                  className="inline-flex text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}