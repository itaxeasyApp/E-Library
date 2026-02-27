"use client";

import { useState } from "react";

export default function BillingPage() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    const res = await fetch("/api/razorpay/order", {
      method: "POST",
    });

    const data = await res.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: data.amount,
      currency: "INR",
      name: "E-Library",
      description: "Test Payment",
      order_id: data.id,
      handler: function (response: any) {
        alert("Payment Successful");
        console.log(response);
      },
      theme: {
        color: "#2563eb",
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
    setLoading(false);
  };

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4">
    
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white text-center">
        <h1 className="text-2xl font-bold tracking-wide">
          E-Library Premium
        </h1>
        <p className="text-sm opacity-90 mt-1">
          Professional Legal Research Access
        </p>
      </div>

      {/* Pricing Section */}
      <div className="p-8">
        
        <div className="text-center mb-6">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            MOST POPULAR PLAN
          </span>

          <h2 className="text-4xl font-bold text-gray-800">
            ₹499
          </h2>
          <p className="text-gray-500 mt-1 text-sm">
            per month
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-3 text-gray-600 text-sm">
            <span className="text-green-500">✔</span>
            Unlimited Case Law Access
          </div>
          <div className="flex items-center gap-3 text-gray-600 text-sm">
            <span className="text-green-500">✔</span>
            Advanced Search Filters
          </div>
          <div className="flex items-center gap-3 text-gray-600 text-sm">
            <span className="text-green-500">✔</span>
            AI-Powered Legal Insights
          </div>
          <div className="flex items-center gap-3 text-gray-600 text-sm">
            <span className="text-green-500">✔</span>
            Download & Print Options
          </div>
        </div>

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-70"
        >
          {loading ? "Processing Payment..." : "Pay Securely with Razorpay"}
        </button>

        {/* Security Note */}
        <p className="text-xs text-gray-400 text-center mt-4">
          🔒 100% Secure Payment powered by Razorpay
        </p>
      </div>
    </div>
  </div>
);
}