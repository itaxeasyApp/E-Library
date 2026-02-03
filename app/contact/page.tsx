"use client"

import React from "react"
import { useState } from "react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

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
} from "lucide-react"

type Method = {
  icon: React.ReactElement
  title: string
  description: string
  contact: string
  availability: string
  action: string
  color: "indigo",
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitted(true)
      setIsSubmitting(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: "",
      })
      setTimeout(() => setIsSubmitted(false), 3000)
    }, 1500)
  }

  const contactMethods: Method[] = [
    {
      icon: <Mail className="w-6 h-6 text-indigo-600" />,
      title: "Email Support",
      description: "Write to our team",
      contact: "info@itaxeasy.com",
      availability: "24/7",
      action: "Send Email",
      color: "indigo"
    },
    {
      icon: <Phone className="w-6 h-6 text-indigo-600" />,
      title: "Phone Support",
      description: "Call our experts",
      contact: "+91 8770877270",
      availability: "Mon–Fri",
      action: "Call Now",
      color: "indigo"
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-indigo-600" />,
      title: "Live Chat",
      description: "Instant help",
      contact: "Website chat",
      availability: "Working hours",
      action: "Start Chat",
      color: "indigo"
    },
    {
      icon: <HeadphonesIcon className="w-6 h-6 text-indigo-600" />,
      title: "Technical Help",
      description: "Tech assistance",
      contact: "info@itaxeasy.com",
      availability: "24/7",
      action: "Get Help",
      color: "indigo"
    },
  ]

  const offices = [
    {
      city: "Noida",
      address: "Sat 1, Flat - 811 Logix Zest Blossom",
      postal: "Noida Sector 143 Noida 201306 (U.P)",
      phone: "8770877270",
      email: "info@itaxeasy.com",
    },
    {
      city: "Gandhi Nagar",
      address: "G - 41, Gandhi Nagar, Near Defence Colony",
      postal: "Padav Gwalior 474002 (M.P)",
      phone: "8770877270",
      email: "info@itaxeasy.com",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="container mx-auto px-4 py-16 space-y-16">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600">
            We’re here to help you anytime.
          </p>
        </div>

        {/* CONTACT METHODS */}
        <div
          className="p-6 rounded-2xl 
             bg-gradient-to-br from-indigo-50 via-white to-purple-50 
             dark:from-[#0F172A] dark:via-[#061236] dark:to-[#091f44] 
             shadow-[0_18px_40px_rgba(15,23,42,0.08)] 
             transition-all duration-300"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card
                key={index}
                className="rounded-2xl shadow-md hover:shadow-xl transition hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center space-y-4">
                  {/* Icon Circle */}
                  <div
                    className={`mx-auto w-12 h-12 rounded-full 
                        bg-${method.color}-100 dark:bg-${method.color}-700 
                        flex items-center justify-center shadow-sm`}
                  >
                    {React.cloneElement(method.icon, {
                      className: `w-6 h-6 text-${method.color}-600 dark:text-${method.color}-300`,
                    })}
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                    {method.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {method.description}
                  </p>

                  {/* Contact */}
                  <p className="font-medium text-gray-900 dark:text-gray-200">
                    {method.contact}
                  </p>

                  {/* Availability Badge */}
                  <Badge
                    variant="outline"
                    className={`border-${method.color}-600 text-${method.color}-600 
                        dark:border-${method.color}-300 dark:text-${method.color}-300`}
                  >
                    {method.availability}
                  </Badge>

                  {/* Action Button */}
                  <Button
                    variant="outline"
                    className={`w-full border-${method.color}-600 text-${method.color}-600 
                        hover:bg-${method.color}-600 hover:text-white 
                        dark:border-${method.color}-300 dark:text-${method.color}-300 
                        dark:hover:bg-${method.color}-400 dark:hover:text-gray-950 
                        transition`}
                  >
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>



        {/* FORM + INFO */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* FORM */}
          <div className="space-y-3">
            <Card className="rounded-xl shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Send className="w-5 h-5 text-indigo-600" />
                  Send Us a Message
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-2">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-green-600">
                      Message Sent Successfully
                    </h3>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid md:grid-cols-2 gap-3">
                      <Input
                        className="h-9"
                        placeholder="Full Name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                      <Input
                        className="h-9"
                        type="email"
                        placeholder="Email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>

                    <Select
                      value={formData.category}
                      onValueChange={(v) =>
                        setFormData({ ...formData, category: v })
                      }
                    >
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="billing">Billing</SelectItem>
                      </SelectContent>
                    </Select>

                    <Input
                      className="h-9"
                      placeholder="Subject"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                    />

                    <Textarea
                      rows={1}
                      className="resize-y"
                      placeholder="Your message..."
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-9 bg-gradient-to-r from-indigo-600 to-purple-600"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* QUICK LINKS */}
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-indigo-600" />
                  Quick Links
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <Button variant="outline">FAQ</Button>
                <Button variant="outline">Pricing</Button>
                <Button variant="outline">Support</Button>
                <Button variant="outline">Documentation</Button>
              </CardContent>
            </Card>
          </div>

          {/* INFO */}
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="flex gap-2">
                  <Clock className="w-5 h-5 text-indigo-600" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <p>Mon–Fri: 9AM – 6PM</p>
                <p>Saturday: 10AM – 4PM</p>
                <p>Sunday: Closed</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="flex gap-2">
                  <Building className="w-5 h-5 text-indigo-600" />
                  Our Offices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-sm">
                {offices.map((o, i) => (
                  <div key={i} className="space-y-1.5">
                    <h4 className="font-semibold text-base">{o.city}</h4>
                    <p className="text-gray-600">{o.address}</p>
                    <p className="text-gray-600">{o.postal}</p>
                    <p className="font-medium">{o.phone}</p>
                    <p className="text-indigo-600">{o.email}</p>
                    {i < offices.length - 1 && (
                      <hr className="my-4 border-gray-200" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
