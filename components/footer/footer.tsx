"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function Footer() {
  const router = useRouter()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">E-Library</span>
            </div>

            <p className="text-gray-400 mb-4">
              Revolutionary legal technology platform powered by AI and quantum computing principles.
            </p>

           <div className="flex space-x-4">

  {/* Email */}
  <button
    onClick={() => router.push("/contact")}
    className="w-11 h-11 rounded-xl 
    bg-white/10 backdrop-blur-sm
    border border-white/20
    flex items-center justify-center
    hover:bg-white/20 transition-all duration-300"
  >
    <Mail className="w-5 h-5 text-blue-400" />
  </button>

  {/* Phone */}
  <button
    onClick={() => router.push("/contact")}
    className="w-11 h-11 rounded-xl 
    bg-white/10 backdrop-blur-sm
    border border-white/20
    flex items-center justify-center
    hover:bg-white/20 transition-all duration-300"
  >
    <Phone className="w-5 h-5 text-emerald-400" />
  </button>

  {/* Location */}
  <button
    onClick={() => router.push("/contact")}
    className="w-11 h-11 rounded-xl 
    bg-white/10 backdrop-blur-sm
    border border-white/20
    flex items-center justify-center
    hover:bg-white/20 transition-all duration-300"
  >
    <MapPin className="w-5 h-5 text-indigo-400" />
  </button>

</div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/case-laws" className="hover:text-white transition-colors">Case Law Search</Link></li>
              <li><Link href="/documents" className="hover:text-white transition-colors">Document Generation</Link></li>
             
              <li><Link href="/valuation" className="hover:text-white transition-colors">Valuation Reports</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/contact" className="hover:text-white transition-colors">Support</Link></li>
              <li><Link href="/profile" className="hover:text-white transition-colors">Profile</Link></li>
              <li><Link href="/service" className="hover:text-white transition-colors">Service</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Itax Easy Private Limited. All rights reserved. | Powered by Itaxeasy
          </p>

        </div>
      </div>
    </footer>
  )
}
  