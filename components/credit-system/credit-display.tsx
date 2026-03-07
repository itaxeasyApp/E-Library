
"use client";

import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Coins, AlertTriangle, CreditCard, X } from "lucide-react";
import { useState } from "react";
import { useRazorpay } from "@/hooks/use-razorpay";
import { useToast } from "@/hooks/use-toast";

export function CreditDisplay() {
  const { user } = useAuth();
  const { makePayment, isLoading } = useRazorpay();
  const { toast } = useToast();
  const [showPurchase, setShowPurchase] = useState(false);

  if (!user) return null;

  const credits = user.credits ?? 0;
  const creditStatus = credits > 50 ? "good" : credits > 10 ? "warning" : "critical";

  const handlePurchaseCredits = async (creditsToAdd: number, amount: number) => {
    try {
      await makePayment({ credits: creditsToAdd, amount });
      setShowPurchase(false);
      toast({
        title: "Payment Completed",
        description: `Your account has been updated with ${creditsToAdd} credits`,
      });
    } catch (error) {
      console.error("Error purchasing credits:", error);
      toast({
        title: "Payment Error",
        description: "Failed to process payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const statusColor =
    creditStatus === "good"
      ? "text-emerald-600"
      : creditStatus === "warning"
      ? "text-amber-600"
      : "text-red-600";

  return (
    <div className="space-y-3">
      {/* ✅ Compact Credit Card */}
      <Card className="rounded-2xl">
        <CardHeader className="pb-2 pt-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Credit Balance</CardTitle>
            <Coins className={statusColor} />
          </div>
          <CardDescription className="text-xs">
            Credits for searches & document access
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-2 pb-3">
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="text-2xl font-semibold leading-none">{credits}</span>
              <span className="text-xs text-muted-foreground">credits</span>
            </div>

            {/* ✅ Smaller progress bar */}
            <Progress
              value={Math.min(100, (credits / 100) * 100)}
              className={
                creditStatus === "good"
                  ? "h-2 bg-emerald-100"
                  : creditStatus === "warning"
                  ? "h-2 bg-amber-100"
                  : "h-2 bg-red-100"
              }
            />

            {/* ✅ Compact warning line */}
            {creditStatus !== "good" && (
              <div className={`flex items-center gap-2 text-xs ${statusColor}`}>
                <AlertTriangle className="h-4 w-4" />
                <span>
                  {creditStatus === "warning"
                    ? "Credits running low"
                    : "Critical credits! Add to continue"}
                </span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-0 pb-4">
          <Button
            variant="outline"
            className="w-full h-9 text-sm"
            onClick={() => setShowPurchase(!showPurchase)}
          >
            <CreditCard className="mr-2 h-4 w-4" />
            {showPurchase ? "Hide Packages" : "Add Credits"}
          </Button>
        </CardFooter>
      </Card>

      {/* ✅ Compact Purchase Panel (Controlled Height) */}
      {showPurchase && (
        <Card className="rounded-2xl overflow-hidden">
          <CardHeader className="py-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold">Purchase Credits</CardTitle>
                <CardDescription className="text-xs">Select a package</CardDescription>
              </div>

              <button
                onClick={() => setShowPurchase(false)}
                className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </CardHeader>

          <CardContent className="pb-3">
            {/* ✅ 3 buttons but compact height */}
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="outline"
                className="h-16 flex flex-col items-center justify-center"
                onClick={() => handlePurchaseCredits(50, 499)}
                disabled={isLoading}
              >
                <span className="text-lg font-bold leading-none">50</span>
                <span className="text-[11px] text-muted-foreground">₹499</span>
              </Button>

              <Button
                variant="outline"
                className="h-16 flex flex-col items-center justify-center border-2 border-indigo-500"
                onClick={() => handlePurchaseCredits(100, 899)}
                disabled={isLoading}
              >
                <span className="text-lg font-bold leading-none">100</span>
                <span className="text-[11px] text-muted-foreground">₹899</span>
                {/* <span className="text-[10px] text-indigo-600">Best</span> */}
              </Button>

              <Button
                variant="outline"
                className="h-16 flex flex-col items-center justify-center"
                onClick={() => handlePurchaseCredits(200, 1699)}
                disabled={isLoading}
              >
                <span className="text-lg font-bold leading-none">200</span>
                <span className="text-[11px] text-muted-foreground">₹1699</span>
              </Button>
            </div>
          </CardContent>

          <CardFooter className="py-3 flex justify-between">
            <Button variant="ghost" className="h-8 text-sm" onClick={() => setShowPurchase(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button variant="default" className="h-8 text-sm" onClick={() => setShowPurchase(false)} disabled={isLoading}>
              Custom
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}