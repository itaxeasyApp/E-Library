"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  Clock,
  Send,
  MessageSquare,
  HeadphonesIcon,
  Building,
  CheckCircle,
  Link2,
  Loader2,
} from "lucide-react";

type ContactCategory = "general" | "technical" | "billing";

type FormState = {
  name: string;
  email: string;
  subject: string;
  category: ContactCategory | "";
  message: string;
};

const SUPPORT_EMAIL = "info@itaxeasy.com";
const PHONE_E164 = "+918770877270"; // tel requires +91...
const PHONE_DISPLAY = "+91 8770877270";
const WHATSAPP_NUMBER = "918770877270"; // whatsapp wa.me requires countrycode+number, no +

function buildGmailLink(
  to: string,
  params?: Record<string, string | undefined>
) {
  const url = new URL("https://mail.google.com/mail/");

  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", to);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value && value.trim()) {
        url.searchParams.set(key, value);
      }
    });
  }

  return url.toString();
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string>("");

const mailtoInfo = useMemo(() => {
  return buildGmailLink(SUPPORT_EMAIL, {
    su: "Support Query - iTaxEasy",
    body: "Hello iTaxEasy Team,",
  });
}, []);

const mailtoTechnical = useMemo(() => {
  return buildGmailLink(SUPPORT_EMAIL, {
    su: "Technical Support - iTaxEasy",
    body: "Hello Technical Team,",
  });
}, []);

  const telHref = useMemo(() => `tel:${PHONE_E164}`, []);
  const whatsappHref = useMemo(
    () => `https://wa.me/${WHATSAPP_NUMBER}`,
    []
  );

  const contactMethods = useMemo(
    () => [
      {
        icon: <Mail className="w-4 h-4" />,
        title: "Email",
        contact: SUPPORT_EMAIL,
        availability: "24/7",
        href: mailtoInfo,
        external: false,
      },
      {
        icon: <Phone className="w-4 h-4" />,
        title: "Phone",
        contact: PHONE_DISPLAY,
        availability: "Mon–Fri",
        href: telHref,
        external: false,
      },
      {
        icon: <MessageSquare className="w-4 h-4" />,
        title: "Live Chat",
        contact: "WhatsApp",
        availability: "Working Hours",
        href: whatsappHref,
        external: true,
      },
      {
        icon: <HeadphonesIcon className="w-4 h-4" />,
        title: "Technical",
        contact: SUPPORT_EMAIL,
        availability: "24/7",
        href: mailtoTechnical,
        external: false,
      },
    ],
    [mailtoInfo, telHref, whatsappHref, mailtoTechnical]
  );

  const offices = useMemo(
    () => [
      {
        city: "Noida",
        address: "Sat 1, Flat - 811 Logix Zest Blossom",
        postal: "Sector 143, Noida 201306 (U.P)",
        phone: PHONE_DISPLAY,
        email: SUPPORT_EMAIL,
      },
      {
        city: "Gwalior",
        address: "G-41, Gandhi Nagar",
        postal: "Padav, Gwalior 474002 (M.P)",
        phone: PHONE_DISPLAY,
        email: SUPPORT_EMAIL,
      },
    ],
    []
  );

  const onChange =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((p) => ({ ...p, [key]: e.target.value }));
    };

  const onCategoryChange = (val: ContactCategory) => {
    setFormData((p) => ({ ...p, category: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // minimal validation (practical)
    if (!formData.name.trim()) return setError("Name is required.");
    if (!formData.email.trim()) return setError("Email is required.");
    if (!formData.subject.trim()) return setError("Subject is required.");
    if (!formData.category) return setError("Category is required.");
    if (!formData.message.trim()) return setError("Message is required.");

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; message?: string }
        | null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.message || "Failed to send message.");
      }

      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        category: "",
        message: "",
      });

      setTimeout(() => setIsSubmitted(false), 2500);
    } catch (err: any) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-950">
      <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-6 space-y-6">
        {/* HEADER */}
        <div className="text-center space-y-1 px-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
            Contact Us
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            Reach our support team anytime.
          </p>
        </div>

        {/* CONTACT METHODS (CLICKABLE CARDS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {contactMethods.map((m, i) => (
            <a
              key={i}
              href={m.href}
              target={m.external ? "_blank" : undefined}
              rel={m.external ? "noopener noreferrer" : undefined}
              className="block"
            >
              <Card className="rounded-md shadow-sm border transition hover:shadow-md hover:-translate-y-[1px] cursor-pointer">
                <CardContent className="p-3 text-center space-y-1">
                  <div className="mx-auto w-9 h-9 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center text-indigo-600">
                    {m.icon}
                  </div>
                  <h3 className="text-sm font-medium">{m.title}</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 break-all">
                    {m.contact}
                  </p>
                  <Badge variant="outline" className="text-[10px]">
                    {m.availability}
                  </Badge>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-3">
            {/* FORM */}
            <Card className="rounded-md shadow-sm border">
              <CardHeader className="py-3 px-3">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                  <Send className="w-4 h-4 text-indigo-600" />
                  Send Message
                </CardTitle>
              </CardHeader>

              <CardContent className="px-3 pb-3 pt-0">
                {isSubmitted ? (
                  <div className="text-center py-6">
                    <CheckCircle className="w-7 h-7 text-green-500 mx-auto mb-2" />
                    <p className="text-sm font-medium text-green-600">
                      Message Sent Successfully
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Our team will reply shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {error ? (
                      <div className="text-xs border border-red-200 bg-red-50 text-red-700 rounded-md px-3 py-2">
                        {error}
                      </div>
                    ) : null}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <Input
                        className="h-9 text-sm"
                        placeholder="Full Name"
                        required
                        value={formData.name}
                        onChange={onChange("name")}
                      />
                      <Input
                        className="h-9 text-sm"
                        type="email"
                        placeholder="Email"
                        required
                        value={formData.email}
                        onChange={onChange("email")}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <Select
                        value={formData.category || undefined}
                        onValueChange={onCategoryChange}
                      >
                        <SelectTrigger className="h-9 text-sm">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                          <SelectItem value="billing">Billing</SelectItem>
                        </SelectContent>
                      </Select>

                      <Input
                        className="h-9 text-sm"
                        placeholder="Subject"
                        required
                        value={formData.subject}
                        onChange={onChange("subject")}
                      />
                    </div>

                    <Textarea
                      rows={2}
                      className="text-sm resize-none"
                      placeholder="Write your message..."
                      required
                      value={formData.message}
                      onChange={onChange("message")}
                    />

                    <Button
                      type="submit"
                      className="w-full h-10 text-sm"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>

                    <p className="text-[11px] text-gray-500 dark:text-gray-400 text-center">
                      By submitting, you agree to be contacted by iTaxEasy support.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* QUICK LINKS */}
            <Card className="rounded-md shadow-sm border">
              <CardHeader className="py-3 px-3">
                <CardTitle className="flex gap-2 text-sm font-semibold">
                  <Link2 className="w-4 h-4 text-indigo-600" />
                  Quick Links
                </CardTitle>
              </CardHeader>

              <CardContent className="p-3 grid grid-cols-2 gap-2">
                <Button asChild size="sm" variant="outline" className="h-9 text-sm">
                  <Link href="/faq">FAQ</Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="h-9 text-sm">
                  <Link href="/pricing">Pricing</Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="h-9 text-sm">
                  <Link href="/support">Support</Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="h-9 text-sm">
                  <Link href="/docs">Docs</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-3">
            <Card className="rounded-md shadow-sm border">
              <CardHeader className="py-3 px-3">
                <CardTitle className="flex gap-2 text-sm">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <p>Mon–Fri: 9AM – 6PM</p>
                <p>Saturday: 10AM – 4PM</p>
                <p>Sunday: Closed</p>
              </CardContent>
            </Card>

            <Card className="rounded-md shadow-sm border">
              <CardHeader className="py-2 px-2">
                <CardTitle className="flex gap-2 text-sm">
                  <Building className="w-4 h-4 text-indigo-600" />
                  Our Offices
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 text-sm space-y-2">
                {offices.map((o, i) => (
                  <div key={i} className="space-y-1">
                    <h4 className="font-semibold text-base">{o.city}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{o.address}</p>
                    <p className="text-gray-600 dark:text-gray-400">{o.postal}</p>

                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 text-indigo-600 hover:underline"
                    >
                      <Phone className="w-4 h-4" />
                      {o.phone}
                    </a>

                    <div>
                      <a
                        href={mailtoInfo}
                        className="inline-flex items-center gap-2 text-indigo-600 hover:underline break-all"
                      >
                        <Mail className="w-4 h-4" />
                        {o.email}
                      </a>
                    </div>

                    {i < offices.length - 1 ? (
                      <hr className="my-3 border-gray-200 dark:border-gray-800" />
                    ) : null}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}