// formTemplates.ts

export interface FormData {
  [key: string]: string | undefined;
  partyName?: string;
  panNumber?: string;
  assYear?: string;
  wardNumber?: string;
  place?: string;
  address?: string;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  refundAmount?: string;
  excessAmount?: string;
  currentDate?: string;
}

export interface FormTemplate {
  title: string;
  generateContent: (data: FormData) => string;
}

export interface GeneratedForm {
  title: string;
  content: string;
}

export const formTemplates: Record<string, FormTemplate> = {

  "Income Tax Refund Application": {
    title: "APPLICATION FOR INCOME TAX REFUND",
    generateContent: (data: FormData) => `To,
The Assessing Officer
Income Tax Department
Ward No: ${data.wardNumber || "____"}
${data.place || "New Delhi"}

Subject: Application for Refund of Excess Income Tax Paid for A.Y. ${data.assYear || "2024-25"}

Respected Sir/Madam,

I, ${data.partyName || "________"}, PAN ${data.panNumber || "________"}, request refund of excess tax paid.

Refund Amount: Rs. ${data.refundAmount || "______"}

Bank Details:
${data.bankName || "______"}
A/c: ${data.accountNumber || "______"}
IFSC: ${data.ifscCode || "______"}

Yours faithfully,
${data.partyName || "________"}

Date: ${data.currentDate}
Place: ${data.place || "____"}`,
  },

  "Excess Payment Refund": {
    title: "EXCESS PAYMENT REFUND",
    generateContent: (data: FormData) => `To,
Income Tax Officer

Refund of excess payment for A.Y. ${data.assYear}

Name: ${data.partyName}
PAN: ${data.panNumber}
Excess Paid: Rs. ${data.excessAmount}

Date: ${data.currentDate}`,
  },

  "GST Refund Application": {
    title: "GST REFUND APPLICATION",
    generateContent: (data: FormData) => `To,
GST Officer

GST Refund Request

Name: ${data.partyName}
GSTIN: ${data.gstin || "____"}
Refund Amount: ${data.refundAmount}

Date: ${data.currentDate}`,
  }

};

export const hasTemplate = (formName: string): boolean => {
  return formName in formTemplates;
};

export const generateFormContent = (
  formName: string,
  data: FormData
): GeneratedForm | null => {
  if (!hasTemplate(formName)) return null;

  const formData: FormData = {
    ...data,
    currentDate:
      data.currentDate ||
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
  };

  return {
    title: formTemplates[formName].title,
    content: formTemplates[formName].generateContent(formData),
  };
};

export const getAvailableTemplates = (): string[] => {
  return Object.keys(formTemplates);
};
