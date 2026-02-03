"use client"

import React from 'react';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Download, Phone, Mail, MessageSquare, FileText, BookOpen, Award, MapPin, Check, FileCheck } from "lucide-react";

// Define TypeScript interfaces
interface ServiceItem {
  id: number;
  title: string;
  description: string;
}

interface SampleCertificate {
  id: number;
  label: string;
  link: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceNeeded: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  serviceNeeded?: string;
  message?: string;
}

// Sample data that would normally come from Redux
const initialServices: ServiceItem[] = [
  { id: 1, title: "Building Structural Stability Certificate", description: "Certification for the structural integrity and stability of buildings for loan, mortgage, or compliance purposes." },
  { id: 2, title: "Plant & Machinery Valuation", description: "Expert valuation of industrial equipment, machinery, and plants for financial, insurance, or asset management needs." },
  { id: 3, title: "Construction Cost Estimation", description: "Detailed cost assessment for construction projects, renovations, or repairs with itemized breakdowns." },
  { id: 4, title: "Property Valuation Certificate", description: "Valuation of residential, commercial, or industrial properties for banks, tax authorities, or legal purposes." },
  { id: 5, title: "Technical Due Diligence", description: "Comprehensive assessment of structural, mechanical, and technical aspects of properties and industrial facilities." },
  { id: 6, title: "Project Completion Certificate", description: "Professional certification confirming completion of construction projects as per approved plans and specifications." },
  { id: 7, title: "Defect Assessment Report", description: "Detailed analysis of structural or construction defects with remedial recommendations." },
  { id: 8, title: "FSI/FAR Certification", description: "Verification and certification of Floor Space Index or Floor Area Ratio for compliance with building regulations." },
  { id: 9, title: "Expert Witness Services", description: "Professional engineering testimony for court cases, arbitrations, and legal disputes." }
];

const initialSampleCertificates: SampleCertificate[] = [
  { id: 1, label: "Building Stability Certificate Sample", link: "/samples/stability-certificate.pdf" },
  { id: 2, label: "Machinery Valuation Report Sample", link: "/samples/machinery-valuation.pdf" },
  { id: 3, label: "Property Valuation Certificate Sample", link: "/samples/property-valuation.pdf" },
  { id: 4, label: "Project Completion Certificate Sample", link: "/samples/completion-certificate.pdf" }
];

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  serviceNeeded: "",
  message: ""
};

export function CharteredEngineerDashboard() {
  // State management (replacing Redux in this standalone component)
  const [services] = useState<ServiceItem[]>(initialServices);
  const [sampleCertificates] = useState<SampleCertificate[]>(initialSampleCertificates);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Define enhanced input styles for form fields
  const inputClassName = "mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500";

  const updateFormField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when field is edited
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = () => {
    const errors: FormErrors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      errors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.serviceNeeded) errors.serviceNeeded = "Please select a service";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        // Send form data to API
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: "Chartered Engineer Service Request: " + formData.serviceNeeded,
            category: "Chartered Engineer",
            message: `Service Requested: ${formData.serviceNeeded}\n\n${formData.message || "No additional message provided."}`,
          }),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setFormSubmitted(true);
          toast({
            title: "Email sent successfully! ✅",
            description: "Your request has been emailed to our team. We'll contact you shortly.",
            variant: "default",
            className: "bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-800",
          });
          setFormData(initialFormData);

          // Reset form after showing success for 5 seconds
          setTimeout(() => {
            setFormSubmitted(false);
          }, 5000);
        } else {
          toast({
            title: "Email sending failed",
            description: result.message || "An error occurred. Please try again.",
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
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Chartered Engineer Services – iTax Easy Private Limited
          </h1>
          <p className="mt-2 text-xl text-gray-600 dark:text-gray-300">
            Professional Engineering Certification & Valuation Services
          </p>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            Trusted since 2019 | Based in Gwalior, Serving PAN India
          </p>
        </div>
      </header>


      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {/* Who We Are Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                Who We Are
              </CardTitle>
            </CardHeader>

            <CardContent className="text-gray-700 dark:text-gray-300 leading-relaxed space-y-4">
              <p>
                <span className="font-medium text-indigo-600 dark:text-indigo-400">iTax Easy Private Limited </span>
                is a government‑registered, GST‑compliant, MSME‑certified company based in Gwalior, Madhya Pradesh.
                Established in 2019, we provide Chartered Engineer services for individuals, businesses, builders, banks, and legal professionals.
              </p>
              <p>
                Our services are led by a <span className="font-medium">Registered Chartered Engineer (IEI)</span>
                and Director of the company, ensuring technical accuracy, compliance, and timely delivery.
              </p>
            </CardContent>
          </Card>

          {/* Our Services Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                Our Chartered Engineer Services
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800">
                      <th className="border border-gray-200 dark:border-gray-600 px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Service
                      </th>
                      <th className="border border-gray-200 dark:border-gray-600 px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((s) => (
                      <tr
                        key={s.id}
                        className="hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
                      >
                        <td className="border border-gray-200 dark:border-gray-600 px-4 py-3 font-medium text-gray-900 dark:text-gray-100">
                          {s.title}
                        </td>
                        <td className="border border-gray-200 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-300">
                          {s.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Authorized & Recognized Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <Award className="h-6 w-6 text-white" />
                </div>
                Authorised & Recognised For
              </CardTitle>
            </CardHeader>

            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Bank Mortgage & Loan Documentation",
                  "Municipal / GDA / PWD / Smart City Compliance",
                  "Legal Proceedings & Civil Engineering Disputes",
                  "Government Tender and Licensing Requirements",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg 
                     bg-white dark:bg-gray-800 
                     border border-gray-200 dark:border-gray-700 
                     hover:bg-indigo-50 dark:hover:bg-indigo-900/30 
                     transition-colors"
                  >
                    <Check className="h-5 w-5 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>


          {/* Sample Certificates Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <FileCheck className="h-6 w-6 text-white" />
                </div>
                Download Sample Certificates
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="mb-4 text-gray-700 dark:text-gray-300 italic">
                (Click to download sample PDFs)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sampleCertificates.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.link}
                    download
                    className="flex items-center gap-3 p-4 rounded-lg 
                     border border-gray-200 dark:border-gray-700 
                     bg-white dark:bg-gray-800 
                     hover:bg-indigo-50 dark:hover:bg-indigo-900/30 
                     transition-colors shadow-sm"
                  >
                    <div className="flex items-center justify-center w-10 h-10 
                          rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                          dark:from-blue-500 dark:to-indigo-500 shadow-sm">
                      <Download className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-gray-900 dark:text-gray-100 font-medium">
                      {cert.label}
                    </span>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>


          {/* Service Locations Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                Service Locations
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                While headquartered in <span className="font-semibold text-indigo-600 dark:text-indigo-400">Gwalior</span>,
                we proudly serve clients in:
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {" "}• Noida • PAN India
                </span>
                <span className="italic text-gray-600 dark:text-gray-400"> (online & site visits)</span>
              </p>
            </CardContent>
          </Card>


          <Card
            className="border border-blue-100 dark:border-blue-800 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-blue-50 to-indigo-50 
             dark:from-blue-900/20 dark:to-indigo-900/20 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <Check className="h-6 w-6 text-white" />
                </div>
                Why Choose iTax Easy?
              </CardTitle>
            </CardHeader>

            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "6+ Years of Trusted Experience",
                  "Certified Chartered Engineer (IEI)",
                  "Government, Legal & Financial Institution Ready",
                  "Tax + Legal + Technical Expertise Under One Roof",
                  "On-Time Reports with Verified Formats",
                  "Affordable & Transparent Pricing",
                ].map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg 
                     bg-white dark:bg-gray-800 
                     border border-gray-200 dark:border-gray-700 
                     hover:bg-indigo-50 dark:hover:bg-indigo-900/30 
                     transition-colors"
                  >
                    <Check className="h-5 w-5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                    <span className="text-gray-800 dark:text-gray-200 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>


          {/* Consultation Form Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                Book a Consultation
              </CardTitle>
            </CardHeader>

            <CardContent>
              {formSubmitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto w-16 h-16 mb-4 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center shadow-md">
                    <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">
                    Email Sent Successfully!
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    Your request has been emailed to our team at info@itaxeasy.com.<br />
                    We'll get back to you soon regarding your certification needs.
                  </p>
                  <Button
                    onClick={() => setFormSubmitted(false)}
                    className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 
                     px-6 py-2 rounded-lg shadow-md transition-colors"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-gray-700 dark:text-gray-300 font-medium">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateFormField('name', e.target.value)}
                      className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-700 dark:text-gray-300 font-medium">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormField('email', e.target.value)}
                      className={`${inputClassName} mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 
                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-gray-700 dark:text-gray-300 font-medium">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormField('phone', e.target.value)}
                      className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="service" className="text-gray-700 dark:text-gray-300 font-medium">Service Needed</Label>
                    <Select
                      value={formData.serviceNeeded}
                      onValueChange={(value) => updateFormField('serviceNeeded', value)}
                    >
                      <SelectTrigger className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 
                                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map(s => (
                          <SelectItem key={s.id} value={s.title}>{s.title}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {formErrors.serviceNeeded && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{formErrors.serviceNeeded}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-gray-700 dark:text-gray-300 font-medium">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={(e) => updateFormField('message', e.target.value)}
                      className="mt-2 w-full min-h-[120px] rounded-md border border-gray-300 dark:border-gray-600 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 
                     py-3 rounded-lg shadow-md font-semibold transition-colors"
                  >
                    Request a Certification
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>


          {/* Contact Information Section */}
          <Card
            className="border border-gray-200 dark:border-gray-700 
             rounded-xl shadow-md hover:shadow-lg 
             transition-all duration-300 ease-out 
             bg-gradient-to-br from-gray-50 via-white to-gray-100 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             mb-8"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
                <div className="flex items-center justify-center w-12 h-12 
                      rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 
                      dark:from-blue-500 dark:to-indigo-500 shadow-sm 
                      transition-transform duration-300 hover:scale-110">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                Contact Us Today
              </CardTitle>
            </CardHeader>

            <CardContent>
              <address className="not-italic text-gray-700 dark:text-gray-300 mb-6 space-y-3">
                <p className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span className="text-gray-900 dark:text-gray-100 font-medium">
                    G-41, Gandhi Nagar, Padav, Gwalior (MP)
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
                  <a
                    href="tel:+919425113371"
                    className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                  >
                    +91 9425113371
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
                  <a
                    href="mailto:info@itaxeasy.com"
                    className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                  >
                    info@itaxeasy.com
                  </a>
                </p>
              </address>

              <a
                href="https://wa.me/8770877270"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 
                 py-3 px-6 rounded-lg shadow-md font-semibold 
                 bg-green-600 hover:bg-green-700 
                 text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.17 1.6 5.97L0 24l6.3-1.65A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zM12 22a9.94 9.94 0 01-5.3-1.53l-.38-.23-3.74.98.99-3.64-.25-.38A9.94 9.94 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.13-7.47c-.28-.14-1.65-.81-1.91-.9-.26-.1-.45-.14-.64.14-.19.28-.74.9-.91 1.09-.17.19-.34.21-.62.07-.28-.14-1.18-.43-2.25-1.37-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.31.42-.46.14-.15.19-.26.28-.43.09-.17.05-.32-.02-.46-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.47-.64-.48h-.55c-.17 0-.46.07-.7.32-.24.25-.92.9-.92 2.19s.94 2.54 1.07 2.72c.13.18 1.85 2.83 4.48 3.97.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z" />
                </svg>
                Talk to an Engineer on WhatsApp
              </a>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default CharteredEngineerDashboard;
