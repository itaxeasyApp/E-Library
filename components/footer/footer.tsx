"use client"
import Link from "next/link"
import { BookOpen, Mail, Phone, MapPin } from "lucide-react"
import { useRouter } from "next/navigation"

export default function Footer() {
  const router = useRouter()

  return (
    <footer className="bg-gray-900 text-white py-6 mt-auto">
      <div className="max-w-6xl mx-auto px-4">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 bg-slate-700 rounded-md flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-semibold">E-Library</span>
            </div>

            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              Professional legal research & compliance platform.
            </p>

            <div className="flex gap-2">
              {[Mail, Phone, MapPin].map((Icon, i) => (
                <button
                  key={i}
                  onClick={() => router.push("/contact")}
                  className="w-9 h-9 rounded-md 
                  bg-white/5 border border-white/10
                  flex items-center justify-center
                  hover:bg-white/10 transition"
                >
                  <Icon className="w-4 h-4 text-gray-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Services</h4>
            <ul className="space-y-1 text-xs text-gray-400">
              <li><Link href="/case-laws" className="hover:text-white transition">Case Law Search</Link></li>
              <li><Link href="/documents" className="hover:text-white transition">Document Generation</Link></li>
              <li><Link href="/valuation" className="hover:text-white transition">Valuation Reports</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Resources</h4>
            <ul className="space-y-1 text-xs text-gray-400">
              <li><Link href="/profile" className="hover:text-white transition">Profile</Link></li>
              <li><Link href="/service" className="hover:text-white transition">Services</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Company</h4>
            <ul className="space-y-1 text-xs text-gray-400">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              {/* <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li> */}
              <li><Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white transition">Terms</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Itax Easy Private Limited. All rights reserved.
        </div>

      </div>
    </footer>
  )
}