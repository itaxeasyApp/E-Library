"use client";
import { useRouter } from "next/navigation";
import { Search, FileText, Scale, User, Coins } from "lucide-react";
import { CreditDisplay } from "@/components/credit-system/credit-display";

export default function DashboardPage() {
  const router = useRouter();

  return (
    // <div className="min-h-screen bg-gray-100 dark:bg-gray-950 px-4 sm:px-6 py-4">
    <div className="bg-gray-100 dark:bg-gray-950 px-4 sm:px-6 py-4">

      {/* HEADER (Smaller) */}
      <div className="mb-4">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-xs text-gray-500">
          Legal Research Overview
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">

        {/* LEFT SECTION */}
        <div className="lg:col-span-3 space-y-4">

          {/* STATS (Compact + Dense) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { title: "Case Laws", value: "3,355" },
              { title: "Tax Circulars", value: "320" },
              { title: "Documents", value: "342" },
              { title: "Searches", value: "56" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3 rounded-md shadow-sm"
              >
                <p className="text-[11px] uppercase tracking-wide text-gray-500">
                  {item.title}
                </p>
                <h2 className="text-lg font-semibold mt-1 text-gray-900 dark:text-white">
                  {item.value}
                </h2>
              </div>
            ))}
          </div>

          {/* QUICK ACCESS (No Huge Boxes) */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md shadow-sm">

            <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-300">
                Quick Access
              </h2>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 p-3">

              {[
                { label: "Search", icon: Search, path: "/case-laws" },
                { label: "Docs", icon: FileText, path: "/documents" },
                { label: "Valuation", icon: Scale, path: "/valuation" },
                { label: "Profile", icon: User, path: "/profile" },
                { label: "Credits", icon: Coins, path: "/test-credits" },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => router.push(item.path)}
                  className="flex flex-col items-center justify-center gap-1 p-3 border border-gray-200 dark:border-gray-800 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition text-xs"
                >
                  <item.icon className="h-4 w-4 text-gray-700 dark:text-gray-300" />
                  {item.label}
                </button>
              ))}

            </div>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="space-y-3">

          {/* Credit Display Compact */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3 rounded-md shadow-sm">
            <CreditDisplay />
          </div>

          {/* Activity Panel Compact */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md shadow-sm">

            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-gray-800">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-300">
                Activity
              </h3>
              <button
                onClick={() => router.push("/activity")}
                className="text-[11px] text-gray-500 hover:underline"
              >
                View
              </button>
            </div>

            <div className="p-3 space-y-2 text-xs max-h-[160px] overflow-y-auto">

              <div className="flex justify-between">
                <span>Searched Sec 68</span>
                <span className="text-gray-400">2h</span>
              </div>

              <div className="flex justify-between">
                <span>Viewed Deed</span>
                <span className="text-gray-400">1d</span>
              </div>

              <div className="flex justify-between">
                <span>Credits Added</span>
                <span className="text-gray-400">3d</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}