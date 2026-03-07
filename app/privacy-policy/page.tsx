"use client";

import { FC } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, Server, Eye, FileText, Shield, Clock } from "lucide-react";
import { sub } from "date-fns";

const PrivacyPolicyPage: FC = () => {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const sections = [
    {
      icon: Lock,
      title: "Introduction",
      content: (
        <>
          <p>
            Welcome to E-Library. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
          </p>         
          <p>E-Library provides access to legal information, case laws from Indian Kanoon and other sources, document generation tools, and other legal research resources. This policy applies to all users of our platform and services.</p>
        </>
      ),
    },
    {
      icon: FileText,
      title: "Information We Collect",
      content: (
        <>
          <ul className="list-disc pl-5 space-y-1">
            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
            <p>Identity Data: Includes name, username or similar identifier, title.</p>
            <p>Contact Data: Includes email address, billing address, and telephone numbers.</p>
            <p>Financial Data: Includes payment card details for subscription services.</p>
            <p>Transaction Data: Includes details about payments to and from you and details of services you have purchased from us.</p>
            <p>Profile Data: Includes your username and password, your interests, preferences, feedback and survey responses.</p>
            <p>Usage Data: Includes information about how you use our website and services, including search queries and documents accessed.</p>            
            <p>Profile Data: Includes your username and password, your interests, preferences, feedback and survey responses.</p>
            <p>Usage Data: Includes information about how you use our website and services, including search queries and documents accessed.</p>
            <p> <strong>Search Data & Case Law Access</strong></p>
            <p>When you use our case law search functionality:</p>
            <p>We store your search queries to improve our service.</p>
            <p>We track which case laws you view to provide features like "recently viewed" and personalized suggestions.</p>
            <p>We collect data on document generation usage to improve our templates.</p>
          </ul>
        </>
      ),
    },
    {
      icon: Server,
      title: "How We Use Your Information",
      content: (
        <>
          <ul className="list-disc pl-5 space-y-1">
            <p>We use your personal data for the following purposes:</p>
            <p>To provide our legal research services and document generation tools</p>
            <p>To manage your account and subscription</p>
            <p>To personalize your experience and offer relevant content</p>
            <p>To improve our platform based on your feedback and usage patterns</p>
            <p>To communicate with you about updates, maintenance, or support</p>
            <p>To comply with legal obligations</p>
            <p><strong>Legal Basis for Processing</strong></p>
            <p>We process your personal data under the following legal bases:</p>
            <p>Performance of a contract when we provide you with our services</p>
            <p>Your consent, where applicable</p>
            <p>Legitimate interests in operating and improving our business</p>
            <p>Compliance with legal obligations</p>
          </ul>
        </>
      ),
    },
    {
      icon: Shield,
      title: "Data Security & Storage",
      content: (
        <>
          <p>
            We have implemented appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed
          </p>
          <p>We limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know. They will only process your personal data on our instructions and they are subject to a duty of confidentiality.</p>
          <p>We store your data securely in India on protected servers. We retain your personal data only for as long as necessary to fulfill the purposes for which we collected it.</p>
        </>
      ),
    },
    {
      icon: Eye,
      title: "Your Privacy Rights",
      content: (
        <>
          <ul className="list-disc pl-5 space-y-1">
            <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data:</p>
            <p>Request access to your personal data</p>
            <p>Request correction of your personal data</p>
            <p>Request erasure of your personal data</p>
            <p>Object to processing of your personal data</p>
            <p>Request restriction of processing your personal data</p>
            <p>Request transfer of your personal data</p>
            <p>Right to withdraw consent</p>
            <p>If you wish to exercise any of these rights, please contact us at info@itaxeasy.com.</p>
          </ul>
        </>
      ),
    },
    {
      icon: Clock,
      title: "Changes to This Privacy Policy",
      content: (
        <>
          <p>
            We may update this privacy policy from time to time. The updated version will be indicated by an updated "Last Updated" date and the updated version will be effective as soon as it is accessible. We encourage you to review this privacy policy frequently to be informed of how we are protecting your information.
          </p>
          <p>If you have any questions about this privacy policy, please contact us at info@itaxeasy.com</p>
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
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last Updated: {currentDate}
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => (
            <Card
              key={index}
              className="border rounded-md shadow-sm"
            >
              <CardContent className="p-4">

                <div className="flex items-center gap-2 mb-2">
                  <section.icon className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed space-y-2">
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

export default PrivacyPolicyPage;