"use client";

import React, { useMemo, useState } from "react";
import {
  FileText,
  Menu,
  X,
  Calculator,
  Receipt,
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

  if (
    typeof formTemplates === "object" &&
    formTemplates !== null &&
    formName in formTemplates
  ) {
    return true;
  }

  if (
    typeof customTemplates === "object" &&
    customTemplates !== null &&
    formName in customTemplates
  ) {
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
  const [previewContent, setPreviewContent] = useState<PreviewContent | null>(
    null,
  );

  const generateAssessmentYears = (count = 10) => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    // Financial year start April
    const fyStart = month >= 4 ? year : year - 1;

    const ayStart = fyStart + 1;

    const years = [];

    for (let i = 0; i < count; i++) {
      const start = ayStart - i;
      const end = start + 1;

      years.push(`${start} - ${end}`);
    }

    return years;
  };
  const assessmentYears = generateAssessmentYears(12);

  const [partyName, setPartyName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  // const [assYear, setAssYear] = useState("2026 - 2027");
  const [assYear, setAssYear] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    const fyStart = month >= 4 ? year : year - 1;
    const ayStart = fyStart + 1;

    return `${ayStart} - ${ayStart + 1}`;
  });

  const [gstNumber, setGstNumber] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [firmName, setFirmName] = useState("");
  const [place, setPlace] = useState("");

  const [creationDate, setCreationDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [filedDate, setFiledDate] = useState("");

  const [showEditForm, setShowEditForm] = useState(false);
  const [editFormData, setEditFormData] = useState<FormData>({});
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);
  const [editableTemplate, setEditableTemplate] = useState("");

  const [localCustomTemplates, setCustomTemplates] =
    useState<Record<string, string>>(customTemplates);

  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [showMultiEmailDialog, setShowMultiEmailDialog] = useState(false);
  const [selectedEmailDocuments, setSelectedEmailDocuments] = useState<
    number[]
  >([]);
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

  const showNotification = (
    message: string,
    type: "success" | "error" | "info" = "success",
  ) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  const tabs = [
    { id: "Tax" as const, label: "Tax", icon: Calculator },
    { id: "GST" as const, label: "GST", icon: Receipt },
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
          Appeal: [
            "CIT(A) Appeal Filing",
            "ITAT Appeal",
            "High Court Appeal",
            "Supreme Court Appeal",
          ],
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
          GST_Returns: [
            "GSTR-1 Filing",
            "GSTR-3B Filing",
            "GSTR-9 Annual Return",
            "GSTR-4 Quarterly Return",
          ],
          GST_Refund: [
            "Export Refund",
            "Input Tax Credit Refund",
            "Excess Payment Refund",
            "Zero Rated Supply Refund",
          ],
          GST_Compliance: [
            "GST Audit",
            "GST Assessment",
            "Notice Reply",
            "Appeal Filing",
          ],
          GST_Invoice: [
            "E-Invoice Generation",
            "E-Way Bill",
            "Invoice Correction",
            "Credit Note",
          ],
        };

      default:
        return {
          General: [
            "General Application",
            "Miscellaneous Request",
            "Information Request",
          ],
        };
    }
  };

  const formCategories = useMemo(
    () => getFormCategoriesForTab(selectedTab),
    [selectedTab],
  );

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
    if (
      typeof formTemplates === "object" &&
      formTemplates !== null &&
      formName in formTemplates
    ) {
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

    const exists = documents.some(
      (d) => d.name === form && d.category === selectedCategory,
    );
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
      showNotification(
        "Please select a document first or template not available",
        "error",
      );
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
            },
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
      const updated = {
        ...localCustomTemplates,
        [formToUse]: editableTemplate,
      };
      setCustomTemplates(updated);
      customTemplates = updated;
    }

    if (editFormData.partyName !== undefined)
      setPartyName(editFormData.partyName);
    if (editFormData.address !== undefined) setAddress(editFormData.address);
    if (editFormData.email !== undefined) setEmail(editFormData.email);
    if (editFormData.gstNumber !== undefined)
      setGstNumber(editFormData.gstNumber);
    if (editFormData.partnerName !== undefined)
      setPartnerName(editFormData.partnerName);
    if (editFormData.firmName !== undefined) setFirmName(editFormData.firmName);
    if (editFormData.assYear !== undefined) setAssYear(editFormData.assYear);
    if (editFormData.place !== undefined) setPlace(editFormData.place);
    if (editFormData.panNumber !== undefined)
      setPanNumber(editFormData.panNumber);
    if (editFormData.wardNumber !== undefined)
      setWardNumber(editFormData.wardNumber);
    if (editFormData.refundAmount !== undefined)
      setRefundAmount(editFormData.refundAmount);
    if (editFormData.tdsAmount !== undefined)
      setTdsAmount(editFormData.tdsAmount);
    if (editFormData.bankName !== undefined) setBankName(editFormData.bankName);
    if (editFormData.accountNumber !== undefined)
      setAccountNumber(editFormData.accountNumber);
    if (editFormData.ifscCode !== undefined) setIfscCode(editFormData.ifscCode);

    setShowEditForm(false);
    setShowTemplateEditor(false);

    showNotification(
      showTemplateEditor && editableTemplate && formToUse
        ? "Form data and template content updated successfully!"
        : "Form data updated successfully!",
      "success",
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
      `You have ${documents.length} documents. Do you want to:\n\n✓ OK - Send MULTIPLE documents in one email\n✗ Cancel - Send only the SELECTED document`,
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
    const body = encodeURIComponent(
      `Please find the ${generated.title} below:\n\n${generated.content}`,
    );
    window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`);

    showNotification(
      `Email prepared for ${emailAddress}. Your default email client should open.`,
      "success",
    );
    setShowEmailDialog(false);
  };

  const handleMultiEmailSend = () => {
    if (selectedEmailDocuments.length === 0 || !emailAddress) {
      showNotification(
        "Please select documents and provide an email address",
        "error",
      );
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
    const body = encodeURIComponent(
      `Please find the following ${selectedEmailDocuments.length} forms below:\n${combined}`,
    );
    window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`);

    showNotification(
      `Email with ${selectedEmailDocuments.length} forms prepared for ${emailAddress}. Your default email client should open.`,
      "success",
    );

    setShowMultiEmailDialog(false);
    setSelectedEmailDocuments([]);
  };

  // ===== Header Toolbar Buttons (new placement) =====
  const opDisabled = !activeDocument;
  const toolbarBtnBase =
    "h-9 px-2.5 rounded-md border text-xs font-medium inline-flex items-center gap-1.5 transition-all select-none";
  const toolbarBtnDisabled = "opacity-50 cursor-not-allowed";
  const toolbarRow = "flex flex-wrap items-center justify-end gap-2";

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
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            {/* Right: Tabs + Toolbar */}
            <div className="hidden lg:flex items-center gap-4 flex-1 justify-end">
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
                        "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition",
                        active
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-gray-700",
                      ].join(" ")}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>

              <div
                className={[
                  toolbarBtnBase,
                  "flex items-center gap-2 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 text-slate-700 dark:text-slate-200",
                ].join(" ")}
              >
                <span className="text-xs font-medium">A.Y.</span>

                <select
                  value={assYear}
                  onChange={(e) => setAssYear(e.target.value)}
                  className="bg-transparent text-xs outline-none border-none focus:ring-0"
                >
                  {assessmentYears.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* Toolbar */}
              <div className="flex items-center gap-2 flex-nowrap overflow-x-auto">
                <button
                  onClick={handleCreate}
                  disabled={opDisabled}
                  className={`${toolbarBtnBase} bg-green-50 border-green-200 text-green-700`}
                >
                  <Plus className="h-4 w-4" /> Create
                </button>

                <button
                  onClick={handlePrint}
                  disabled={opDisabled}
                  className={`${toolbarBtnBase} bg-blue-50 border-blue-200 text-blue-700`}
                >
                  <Printer className="h-4 w-4" /> Print
                </button>

                <button
                  onClick={handlePreview}
                  disabled={opDisabled}
                  className={`${toolbarBtnBase} bg-purple-50 border-purple-200 text-purple-700`}
                >
                  <Eye className="h-4 w-4" /> Preview
                </button>

                <button
                  onClick={handleEdit}
                  disabled={opDisabled}
                  className={`${toolbarBtnBase} bg-orange-50 border-orange-200 text-orange-700`}
                >
                  <Edit className="h-4 w-4" /> Edit
                </button>

                <button
                  onClick={() => {
                    if (!activeDocument) return;
                    const ok = confirm("Delete selected document?");
                    if (!ok) return;
                    handleDelete(activeDocument);
                  }}
                  disabled={opDisabled}
                  className={`${toolbarBtnBase} bg-red-50 border-red-200 text-red-700`}
                >
                  <Trash2 className="h-4 w-4" /> Detete
                </button>

                <button
                  onClick={handleSendMail}
                  disabled={opDisabled}
                  className={`${toolbarBtnBase} bg-emerald-50 border-emerald-200 text-emerald-700`}
                >
                  <Send className="h-4 w-4" /> Mail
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

              <div
                className={[
                  toolbarBtnBase,
                  "flex items-center gap-2 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 text-slate-700 dark:text-slate-200",
                ].join(" ")}
              >
                <span className="text-xs font-medium">A.Y.</span>

                <select
                  value={assYear}
                  onChange={(e) => setAssYear(e.target.value)}
                  className="bg-transparent text-xs outline-none border-none focus:ring-0"
                >
                  {assessmentYears.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleCreate}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-green-50 border-green-200 text-green-700",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Plus className="h-4 w-4" /> Create
                </button>
                <button
                  onClick={handlePrint}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-blue-50 border-blue-200 text-blue-700",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Printer className="h-4 w-4" /> Print
                </button>
                <button
                  onClick={handlePreview}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-purple-50 border-purple-200 text-purple-700",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Eye className="h-4 w-4" /> Preview
                </button>
                <button
                  onClick={handleEdit}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-orange-50 border-orange-200 text-orange-700",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Edit className="h-4 w-4" /> Edit
                </button>
                <button
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-red-50 border-red-200 text-red-700",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                  onClick={() => {
                    if (!activeDocument) return;
                    const ok = confirm("Delete selected document?");
                    if (!ok) return;
                    handleDelete(activeDocument);
                    showNotification(
                      "Document deleted successfully",
                      "success",
                    );
                  }}
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
                <button
                  onClick={handleSendMail}
                  disabled={opDisabled}
                  className={[
                    toolbarBtnBase,
                    "bg-emerald-50 border-emerald-200 text-emerald-700",
                    opDisabled ? toolbarBtnDisabled : "",
                  ].join(" ")}
                >
                  <Send className="h-4 w-4" /> Mail
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      {/* ===================== MAIN COMPACT LAYOUT ===================== */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div
          className="grid
          grid-cols-1
          xl:grid-cols-[1fr_420px]
          gap-4 items-start"
         >
          {/* ================= LEFT SIDE ================= */}
          <div className="space-y-4">
            {/* -------- FORM CATEGORIES -------- */}
            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-md p-3">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800 dark:text-white">
                  Form Categories
                </h2>

                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory("")}
                    className="text-xs px-2 py-1 bg-slate-100 dark:bg-gray-700 rounded-md hover:bg-slate-200 dark:hover:bg-gray-600"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {Object.keys(formCategories).map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      className={[
                        "px-3 py-1.5 text-xs rounded-full border transition",
                        active
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-slate-50 dark:bg-gray-700 border-slate-200 dark:border-gray-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-gray-600",
                      ].join(" ")}
                    >
                      {category.replace(/_/g, " ")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* -------- PARTY DETAILS (NOW JUST BELOW CATEGORIES) -------- */}
            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-md p-4 space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Party Name
                </label>
                <input
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    GST No.
                  </label>
                  <input
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Partner
                  </label>
                  <input
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Firm
                  </label>
                  <input
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center gap-3">
                <div className="flex-1">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Place
                  </label>
                  <input
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="space-y-4">
            {/* -------- ASSESSMENT FORMS -------- */}
            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-md p-3">
              <h3 className="text-sm font-semibold mb-2 text-slate-800 dark:text-white">
                {selectedCategory
                  ? selectedCategory.replace(/_/g, " ")
                  : "Select a category"}
              </h3>

              {!selectedCategory ? (
                <div className="h-28 flex items-center justify-center text-xs text-slate-500">
                  Choose category
                </div>
              ) : (
                <div className="max-h-40 overflow-y-auto space-y-1">
                  {formCategories[selectedCategory]?.map((form) => {
                    const created = documents.some(
                      (d) => d.name === form && d.category === selectedCategory,
                    );
                    return (
                      <button
                        key={form}
                        onClick={() => handleFormSelect(form)}
                        className={[
                          "w-full text-left px-3 py-2 text-xs rounded-md border transition",
                          created
                            ? "bg-green-50 border-green-200 text-green-700"
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100",
                        ].join(" ")}
                      >
                        {form}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            {/* -------- DOCUMENTS LIST -------- */}
            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-md overflow-hidden">
              {/* Header */}
              <div className="bg-blue-600 text-white text-center py-2 text-sm font-semibold">
                Documents List
              </div>

              {/* Documents */}
              <div className="max-h-52 overflow-y-auto p-3 space-y-2">
                {documents.length === 0 ? (
                  <div className="text-xs text-slate-500 text-center py-6">
                    No documents created
                  </div>
                ) : (
                  documents.map((doc) => (
                    <div
                      key={doc.id}
                      className={[
                        "p-2 text-xs rounded-md border flex justify-between items-center transition",
                        activeDocument === doc.id
                          ? "bg-blue-50 border-blue-300"
                          : "bg-slate-50 border-slate-200 hover:bg-slate-100",
                      ].join(" ")}
                    >
                      <span
                        onClick={() => {
                          setActiveDocument(doc.id);
                          setSelectedDocuments([doc.id]);
                        }}
                        className="cursor-pointer truncate"
                      >
                        {doc.name}
                      </span>

                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* ================= LETTERS CONTROLS ================= */}
              <div className="border-t border-slate-200 dark:border-gray-700 p-3 bg-slate-50 dark:bg-gray-700 space-y-3">
                {/* Dates Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* Creation Date */}
                  <div className="space-y-1">
                    <label className="text-slate-600 dark:text-slate-300">
                      Letters Creation Date
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={creationDate}
                        onChange={(e) => setCreationDate(e.target.value)}
                        className="flex-1 px-2 py-1 border border-slate-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800"
                      />
                      <button
                        onClick={() => {
                          if (!activeDocument) {
                            showNotification("Select document first", "error");
                            return;
                          }

                          setDocuments((prev) =>
                            prev.map((d) =>
                              d.id === activeDocument
                                ? {
                                    ...d,
                                    createdOn: new Date(
                                      creationDate,
                                    ).toLocaleDateString(),
                                  }
                                : d,
                            ),
                          );

                          showNotification("Creation date updated", "success");
                        }}
                        disabled={!activeDocument}
                        className={[
                          "px-3 py-1 rounded text-white text-xs",
                          activeDocument
                            ? "bg-blue-600 hover:bg-blue-700"
                            : "bg-gray-400 cursor-not-allowed",
                        ].join(" ")}
                      >
                        U. Update
                      </button>
                    </div>
                  </div>

                  {/* Filing Date */}
                  <div className="space-y-1">
                    <label className="text-slate-600 dark:text-slate-300">
                      Letters Filing Date
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={filedDate}
                        onChange={(e) => setFiledDate(e.target.value)}
                        className="flex-1 px-2 py-1 border border-slate-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800"
                      />
                      <button
                        onClick={() => {
                          if (!filedDate) {
                            showNotification("Select filing date", "error");
                            return;
                          }
                          if (!activeDocument) {
                            showNotification("Select document first", "error");
                            return;
                          }

                          setDocuments((prev) =>
                            prev.map((d) =>
                              d.id === activeDocument
                                ? {
                                    ...d,
                                    filedDate: new Date(
                                      filedDate,
                                    ).toLocaleDateString(),
                                  }
                                : d,
                            ),
                          );

                          showNotification("Filed date updated", "success");
                        }}
                        disabled={!activeDocument || !filedDate}
                        className={[
                          "px-3 py-1 rounded text-white text-xs",
                          activeDocument && filedDate
                            ? "bg-blue-600 hover:bg-blue-700"
                            : "bg-gray-400 cursor-not-allowed",
                        ].join(" ")}
                      >
                        F. Filed
                      </button>
                    </div>
                  </div>
                </div>

                {/* Letters Section */}
                <div className="pt-2 border-t border-slate-200 dark:border-gray-600 text-center">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-2">
                    Letters
                  </h3>

                  {!activeDocument && documents.length > 0 && (
                    <div className="text-xs text-yellow-700 bg-yellow-50 border border-yellow-200 rounded p-2 mb-2">
                      ⚠️ Please select a document to enable operations
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row justify-center gap-2">
                    {/* PDF Button */}
                    <button
                      disabled={!activeDocument}
                      className={[
                        "px-3 py-2 text-xs rounded text-white transition",
                        activeDocument
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "bg-gray-400 cursor-not-allowed",
                      ].join(" ")}
                      onClick={() => {
                        if (!activeDocument) return;
                        handlePrint();
                      }}
                    >
                      Y. PDF for uploading to IT Portal
                    </button>

                    {/* Computation */}
                    <button
                      disabled={!activeDocument}
                      className={[
                        "px-3 py-2 text-xs rounded text-white transition",
                        activeDocument
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-gray-400 cursor-not-allowed",
                      ].join(" ")}
                      onClick={() => {
                        if (!activeDocument) return;
                        showNotification("Computation started...", "info");
                      }}
                    >
                      M. Computation
                    </button>
                  </div>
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
                  <p className="font-bold mb-2">
                    No content available for this template.
                  </p>
                  <p>
                    The template system was unable to generate content for the
                    selected document.
                  </p>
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
                <Edit className="h-5 w-5 mr-2" /> Edit Form:{" "}
                {documents.find((d) => d.id === activeDocument)?.name}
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
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Party Name:
                  </label>
                  <input
                    type="text"
                    value={editFormData.partyName || partyName}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        partyName: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    placeholder="e.g., Abha Gaur"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Address:
                  </label>
                  <textarea
                    value={editFormData.address || address}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    rows={2}
                    placeholder="e.g., 35 Khurjey Wala Mohalla, Gwalior..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email:
                    </label>
                    <input
                      type="email"
                      value={editFormData.email || email}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          email: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., example@gmail.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      GST Number:
                    </label>
                    <input
                      type="text"
                      value={editFormData.gstNumber || gstNumber}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          gstNumber: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., 07AABCU9603R1ZV"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Partner Name:
                    </label>
                    <input
                      type="text"
                      value={editFormData.partnerName || partnerName}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          partnerName: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., Raj Kumar Kushwah"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Firm Name:
                    </label>
                    <input
                      type="text"
                      value={editFormData.firmName || firmName}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          firmName: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., Anshul Goods Carriers"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Assessment Year:
                  </label>
                  <select
                    value={editFormData.assYear || assYear}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        assYear: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                  >
                    <option>2026 - 2027</option>
                    <option>2025 - 2026</option>
                    <option>2024 - 2025</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      PAN Number:
                    </label>
                    <input
                      type="text"
                      value={editFormData.panNumber || panNumber}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          panNumber: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., ABCDE1234F"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Ward Number:
                    </label>
                    <input
                      type="text"
                      value={editFormData.wardNumber || wardNumber}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          wardNumber: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., Ward-1(1)"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Refund Amount:
                    </label>
                    <input
                      type="text"
                      value={editFormData.refundAmount || refundAmount}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          refundAmount: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., ₹50,000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      TDS Amount:
                    </label>
                    <input
                      type="text"
                      value={editFormData.tdsAmount || tdsAmount}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          tdsAmount: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., ₹5,000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Bank Name:
                    </label>
                    <input
                      type="text"
                      value={editFormData.bankName || bankName}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          bankName: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., State Bank of India"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Account Number:
                    </label>
                    <input
                      type="text"
                      value={editFormData.accountNumber || accountNumber}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          accountNumber: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., 12345678901234"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                      IFSC Code:
                    </label>
                    <input
                      type="text"
                      value={editFormData.ifscCode || ifscCode}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          ifscCode: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                      placeholder="e.g., SBIN0001234"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Place:
                  </label>
                  <input
                    type="text"
                    value={editFormData.place || place}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        place: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
                    placeholder="Enter place name"
                  />
                </div>

                {/* Template Editor */}
                <div className="border-t border-slate-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Template Content
                    </h4>
                    <div className="flex gap-2">
                      {customTemplates[
                        documents.find((d) => d.id === activeDocument)?.name ||
                          ""
                      ] && (
                        <span className="px-2 py-1 text-xs bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 rounded">
                          Custom Template Active
                        </span>
                      )}
                      <button
                        onClick={() =>
                          setShowTemplateEditor(!showTemplateEditor)
                        }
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
                          Changes will be saved and persist for this form until
                          reset.
                        </p>

                        {customTemplates[
                          documents.find((d) => d.id === activeDocument)
                            ?.name || ""
                        ] && (
                          <button
                            onClick={() => {
                              const formToReset = documents.find(
                                (d) => d.id === activeDocument,
                              )?.name;
                              if (!formToReset) return;
                              if (
                                !confirm(
                                  "Reset template to original? This will remove all custom changes.",
                                )
                              )
                                return;

                              setCustomTemplates((prev) => {
                                const next = { ...prev };
                                delete next[formToReset];
                                customTemplates = next;
                                return next;
                              });

                              const data = getFormData();
                              const gen = generateFormContent(
                                formToReset,
                                data,
                              );
                              if (gen?.content)
                                setEditableTemplate(gen.content);

                              showNotification(
                                "Template reset to original!",
                                "success",
                              );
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
                      title:
                        documents.find((d) => d.id === activeDocument)?.name ||
                        "Edited Form",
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
                      <label
                        key={doc.id}
                        className="flex items-center space-x-2"
                      >
                        <input
                          type="checkbox"
                          checked={selectedEmailDocuments.includes(doc.id)}
                          onChange={(e) => {
                            if (e.target.checked)
                              setSelectedEmailDocuments((p) => [...p, doc.id]);
                            else
                              setSelectedEmailDocuments((p) =>
                                p.filter((id) => id !== doc.id),
                              );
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
                      {selectedEmailDocuments.length} of {documents.length}{" "}
                      selected
                    </span>
                    <div className="space-x-2">
                      <button
                        onClick={() =>
                          setSelectedEmailDocuments(documents.map((d) => d.id))
                        }
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Select All
                      </button>
                      <button
                        onClick={() => setSelectedEmailDocuments([])}
                        className="text-red-600 hover:text-red-800"
                      >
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
                  📧 All selected forms will be combined into one email with
                  clear separators between each form.
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-slate-200 dark:border-gray-700">
              <button
                onClick={handleMultiEmailSend}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!emailAddress || selectedEmailDocuments.length === 0}
              >
                <Send className="h-4 w-4" /> Send{" "}
                {selectedEmailDocuments.length} Forms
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
                  Note: This will open your default email client with the form
                  content pre-filled.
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
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.filter((x) => x.id !== n.id),
                    )
                  }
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
