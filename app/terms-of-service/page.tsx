"use client";
import { FC } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  Users,
  Copy,
  CreditCard,
  AlertTriangle,
  Scale,
} from "lucide-react";

const TermsOfServicePage: FC = () => {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const sections = [
    {
      icon: FileText,
      title: "Introduction",
      content: (
        <>
          <p>
           These Terms of Service ("Terms") govern your access to and use of E-Library's website, mobile application, and services, including the legal document generation system, case law database, and other features (collectively, the "Services").
          </p>
          <p>
           By accessing or using the Services, you agree to be bound by these Terms. If you disagree with any part of the Terms, you may not access the Services.
          </p>
        </>
      ),
    },
    {
      icon: Users,
      title: "User Accounts",
      content: (
        <>
          <ul className="list-disc pl-5 space-y-1">
            <p>To access certain features of our Services, you may be required to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
            <p>You must be at least 18 years of age to create an account.</p>
            <p>You must provide accurate and complete information when creating your account.</p>
            <p>You are responsible for safeguarding your password and for all activities that occur under your account.</p>
            <p>You must notify us immediately of any unauthorized use of your account or any other breach of security.</p>
           <p>We reserve the right to terminate accounts or suspend access at our discretion.</p>
          </ul>
        </>
      ),
    },
    {
      icon: Copy,
      title: "Intellectual Property",
      content: (
        <>
          <p>
           The Service and its original content, features, and functionality are owned by E-Library and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
          </p>
          <p>Our platform includes content from multiple sources:</p>
          <ul className="list-disc pl-5 space-y-1">
            <p>Case laws from Indian Kanoon and other legal databases are subject to their respective terms and conditions.</p>
            <p>Document templates created by E-Library are our intellectual property.</p>
            <p>User-generated content remains the property of the user, but you grant us a license to use, store, and display it in connection with providing the Services.</p>
            <p>You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our platform, except as permitted by these Terms.</p>
          </ul>
        </>
      ),
    },

    {
      icon: CreditCard,
      title: "Subscription & Payments",
      content: (
        <>
          <ul className="list-disc pl-5 space-y-1">
            <p>Some features of our Services require a subscription. By subscribing to our Services:</p>
            <p>You agree to pay all fees in accordance with the subscription plan you select.</p>
            <p>Subscription fees are billed in advance on a recurring basis, depending on the plan you select.</p>
            <p>You authorize us to charge the payment method you provide for all applicable fees.</p>
            <p>Subscription fees are non-refundable except as required by law or as expressly stated in these Terms.</p>
            <p>We may change subscription fees by giving you notice before the changes take effect.</p>
            <p><strong>Free Trials</strong></p>
            <p>We may offer free trials to new users. At the end of the trial period, your account will automatically be charged for the subscription unless you cancel before the trial ends.</p>
          </ul>
        </>
      ),
    },
    {
      icon: AlertTriangle,
      title: "Limitations of Liability",
      content: (
        <>
          <p>
           To the maximum extent permitted by law, E-Library, its directors, employees, partners, agents, suppliers, or affiliates, shall not be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
          </p>
          <p>Your access to or use of or inability to access or use the Services.</p>
          <p>Any conduct or content of any third party on the Services.</p>
          <p>Any content obtained from the Services.</p>
          <p>Unauthorized access, use or alteration of your transmissions or content.</p>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-500 p-3 text-xs">
          <strong>Important:</strong> The legal information provided through our Services is not guaranteed to be complete, accurate, or up-to-date. Use of our document generation tools does not create an attorney-client relationship. Always consult with a qualified attorney for specific legal matters.
          </div>
        </>
      ),
    },
    {
      icon: Scale,
      title: "Changes to Terms",
      content: (
        <>
          <p>
           We may modify or revise these Terms at any time at our sole discretion. If we make changes, we will notify you by updating the date at the top of these Terms and, in some cases, we may provide you with additional notice.
          </p>
          <p>Your continued use of our Services after the Terms have been updated constitutes your acceptance of the updated Terms.</p>
          <p>If you have any questions about these Terms, please contact us at terms@elibrary.com.</p>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">

        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
            Terms of Service
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last Updated: {currentDate}
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => (
            <Card key={index} className="border rounded-md shadow-sm">
              <CardContent className="p-4">

                <div className="flex items-center gap-2 mb-2">
                  <section.icon className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2 leading-relaxed">
                  {section.content}
                </div>

              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;