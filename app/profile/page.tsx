"use client";

import { useAuth } from "@/components/auth-provider";
import { CreditDisplay } from "@/components/credit-system/credit-display";
import { TransactionDetailsDialog } from "@/components/transaction-details-dialog";
import { EditProfileDialog } from "@/components/edit-profile-dialog";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";



import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  User,
  CreditCard,
  History,
  Settings,
  IndianRupee,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  RefreshCw,
  Eye,
} from "lucide-react";
import { useRazorpay } from "@/hooks/use-razorpay";
import { useTransactionHistory } from "@/hooks/use-transaction-history";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

export default function ProfilePage() {
  const { user, logout, refreshUser, access_token, updateProfile } = useAuth();
  const router = useRouter();
  const { makePayment, isLoading: isPaymentLoading } = useRazorpay();
  const {
    transactions,
    loading: transactionsLoading,
    refetch,
  } = useTransactionHistory();
  const { toast } = useToast();
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [openBilling, setOpenBilling] = useState(false);
  

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || "",
    email: user?.email || "",
    role: user?.role || "",
    lastLoggedin: user?.lastLoggedin || "",
  });

  // Authentication check
  useEffect(() => {
    if (!access_token || !user) {
      router.push("/auth/signin");
    }
  }, [access_token, user, router]);

  // Separate effect for data initialization - runs only once on mount
  useEffect(() => {
    // Don't attempt to load data if not authenticated
    if (!access_token) return;

    // Refresh user data and transactions when the page loads
    const initializeData = async () => {
      try {
        const userData = await refreshUser();

        await refetch();
      } catch (error) {
        console.error("Failed to initialize profile data:", error);
      }
    };

    initializeData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array means it runs once on mount

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!isEditing) return;

    const data = {
      displayName: formData.displayName,
      email: formData.email,
      role: formData.role,
    };

    console.log("✅ Updated User Data:", data);
    const success = await updateProfile(data);

    if (!success) return;

    refreshUser();
    console.log("✅ Updated User Data:", formData);
    setIsEditing(false);
  };


  const handlePayment = async () => {
  try {
    const res = await fetch("/api/razorpay/order", {
      method: "POST",
    });

    const data = await res.json();

   const options = {
  key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  amount: data.amount,
  currency: "INR",
  name: "E-Library",
  description: "Premium Subscription",
  order_id: data.id,
  handler: function (response: any) {
    console.log("Payment Success:", response);

    setOpenBilling(false);

    setTimeout(() => {
      router.push("/case-laws");
    }, 700);
  },
  theme: {
    color: "#2563eb",
  },
};


    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  } catch (error) {
    console.error("Payment error:", error);
  }
};

  const handleCreditPurchase = async (credits: number, amount: number) => {
    try {
      await makePayment({
        credits,
        amount,
        onSuccess: async (transaction) => {
          console.log("Payment success callback triggered:", transaction);

          // Refetch transactions and refresh user data after successful payment
          try {
            // Add a small delay to allow backend processing to complete
            await new Promise((resolve) => setTimeout(resolve, 500));

            // Refresh both in parallel
            const [userData, _] = await Promise.all([refreshUser(), refetch()]);

            console.log(
              "Transaction history and user data refreshed:",
              userData
                ? `Credits: ${userData.credits}`
                : "No user data returned"
            );

            // Show success toast
            toast({
              title: "Credits Added Successfully",
              description: `${credits} credits have been added to your account.`,
              variant: "default",
            });
          } catch (refreshError) {
            console.error("Error refreshing data:", refreshError);
          }
        },
      });
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Error",
        description: "Failed to process payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction);
    setIsDialogOpen(true);
  };

  if (!user) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <p>Please sign in to view your profile</p>
          <Button
            onClick={() => router.push("/auth/signin")}
            className="mt-4"
          >
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await logout(user.id);
    router.push("/auth/signin");
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Title + Subtitle */}
          <div className="text-center md:text-left">
            <h1
              className="text-4xl font-bold 
                     bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-600 
                     bg-clip-text text-transparent ml-4"
            >
              My Profile
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300 ml-4">
              Manage your account and credits
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="rounded-lg border border-gray-300 text-gray-700 bg-white 
                     dark:border-gray-600 dark:text-gray-200 dark:bg-gray-900
                     hover:bg-gradient-to-r hover:from-indigo-50 hover:to-blue-50 
                     dark:hover:from-gray-800 dark:hover:to-indigo-900
                     transition-all duration-300 ease-out shadow-sm"
              onClick={async () => {
                const userData = await refreshUser();
                console.log("Manual refresh - User data:", userData);
                toast({
                  title: "Profile Refreshed",
                  description: `Credits: ${userData?.credits || 0}`,
                });
              }}
            >
              <RefreshCw className="h-4 w-4 mr-2 text-indigo-600 dark:text-indigo-400" />
              Refresh
            </Button>

            <Button variant="outline" className="rounded-lg border-2 border-red-400 text-red-600 bg-white dark:border-red-500 dark:text-red-400 dark:bg-gray-900 hover:bg-red-50 dark:hover:bg-red-900 transition-all duration-300 ease-out shadow-sm" onClick={handleSignOut} > Sign Out </Button>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Tabs defaultValue="profile">
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger value="profile">
                  <User className="h-4 w-4 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="credits">
                  <CreditCard className="h-4 w-4 mr-2 text-green-600 dark:text-green-400" />
                  Credits
                </TabsTrigger>
                <TabsTrigger value="history">
                  <History className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                  History
                </TabsTrigger>
              </TabsList>

              <TabsContent value="profile">
                <Card className="border border-gray-200 dark:border-gray-700 
                rounded-xl 
                bg-gradient-to-br from-green-50 via-green-10 to-white 
                dark:from-gray-900 dark:via-indigo-900 dark:to-gray-800
                shadow-md hover:shadow-lg transition-all duration-300 ease-out py-5 ml-4">
                  <CardHeader className="flex flex-row justify-between items-center">
                    <div>
                      <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                        Profile Information
                      </CardTitle>
                      <CardDescription className="mt-1 text-gray-600 dark:text-gray-400">
                        Your personal information
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(!isEditing)}
                      size="sm"
                      className="border-gray-300 text-gray-700 bg-white 
                 dark:border-gray-600 dark:text-gray-200 dark:bg-gray-900
                 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      {isEditing ? "Cancel" : "Edit"}
                    </Button>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Name
                        </p>
                        <Input
                          name="displayName"
                          value={formData.displayName}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="rounded-lg border-gray-300 dark:border-gray-600 
                     focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Email
                        </p>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled
                          className="rounded-lg border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      {/* Account Type */}
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Account Type
                        </p>
                        <Input
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          disabled
                          className="rounded-lg border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      {/* Last Login */}
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Last Login
                        </p>
                        <Input
                          name="lastLoggedin"
                          value={
                            formData.lastLoggedin
                              ? new Date(formData.lastLoggedin).toLocaleString()
                              : "N/A"
                          }
                          disabled
                          className="rounded-lg border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </div>

                    {/* Save Button */}
                    {isEditing && (
                      <div className="flex justify-end">
                        <Button
                          onClick={handleSave}
                          className="rounded-lg bg-gradient-to-r from-indigo-600 to-blue-500 
                     text-white px-6 py-2 font-medium shadow 
                     hover:opacity-90 transition"
                        >
                          Save
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

              </TabsContent>

              <TabsContent value="credits">
                <Card>
                  <CardHeader>
                    <CardTitle>Credit Management</CardTitle>
                    <CardDescription>View and purchase credits</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Current Balance
                          </p>
                          <p className="text-3xl font-bold">
                            {(() => {
                              console.log(
                                "Rendering credits value:",
                                user.credits,
                                "Type:",
                                typeof user.credits
                              );
                              const creditsValue =
                                typeof user.credits === "number"
                                  ? user.credits
                                  : user.credits
                                    ? parseInt(String(user.credits))
                                    : 0;
                              return `${creditsValue} credits`;
                            })()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Credit Usage
                          </p>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                            <span>Case Law Search: 1 credit</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                            <span>Document View: 2 credits</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                            <span>Document Download: 5 credits</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                          variant="outline"
                          className="h-auto py-4 flex flex-col hover:border-blue-500 transition-colors"
                          onClick={() => handleCreditPurchase(50, 499)}
                          disabled={isPaymentLoading}
                        >
                          {isPaymentLoading ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                          ) : (
                            <>
                              <span className="text-2xl font-bold">50</span>
                              <span className="text-sm text-muted-foreground">
                                credits
                              </span>
                              <span className="mt-2 font-medium flex items-center">
                                <IndianRupee className="h-4 w-4" />
                                499
                              </span>
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          className="h-auto py-4 flex flex-col border-2 border-blue-500 hover:border-blue-600 transition-colors"
                          onClick={() => handleCreditPurchase(100, 899)}
                          disabled={isPaymentLoading}
                        >
                          {isPaymentLoading ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                          ) : (
                            <>
                              <span className="text-2xl font-bold">100</span>
                              <span className="text-sm text-muted-foreground">
                                credits
                              </span>
                              <span className="mt-2 font-medium flex items-center">
                                <IndianRupee className="h-4 w-4" />
                                899
                              </span>
                              <span className="text-xs text-blue-500 mt-1">
                                Best Value
                              </span>
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          className="h-auto py-4 flex flex-col hover:border-blue-500 transition-colors"
                          onClick={() => handleCreditPurchase(200, 1699)}
                          disabled={isPaymentLoading}
                        >
                          {isPaymentLoading ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                          ) : (
                            <>
                              <span className="text-2xl font-bold">200</span>
                              <span className="text-sm text-muted-foreground">
                                credits
                              </span>
                              <span className="mt-2 font-medium flex items-center">
                                <IndianRupee className="h-4 w-4" />
                                1699
                              </span>
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Transaction History</CardTitle>
                        <CardDescription className="mt-2">
                          Your credit purchase and usage history
                        </CardDescription>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={refetch}
                        disabled={transactionsLoading}
                      >
                        <RefreshCw
                          className={`h-4 w-4 mr-2 ${transactionsLoading ? "animate-spin" : ""
                            }`}
                        />
                        Refresh
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {transactionsLoading ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin" />
                        <span className="ml-2">Loading transactions...</span>
                      </div>
                    ) : transactions.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>No transaction history available yet</p>
                        <p className="text-sm mt-2">
                          Purchase credits to see your transaction history here
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {transactions.map((transaction) => (
                          <div
                            key={transaction.id}
                            onClick={() => handleTransactionClick(transaction)}
                            className="border rounded-lg p-4 bg-card hover:bg-accent/50 transition-colors cursor-pointer group"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                                  {transaction.status === "success" && (
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                  )}
                                  {transaction.status === "failed" && (
                                    <XCircle className="h-5 w-5 text-red-500" />
                                  )}
                                  {transaction.status === "pending" && (
                                    <Clock className="h-5 w-5 text-yellow-500" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <h4 className="font-medium text-sm">
                                      {transaction.description}
                                    </h4>
                                    <Badge
                                      variant={
                                        transaction.status === "success"
                                          ? "default"
                                          : transaction.status === "failed"
                                            ? "destructive"
                                            : "secondary"
                                      }
                                      className="text-xs"
                                    >
                                      {transaction.status.toUpperCase()}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    {new Date(
                                      transaction.timestamp
                                    ).toLocaleDateString()}{" "}
                                    at{" "}
                                    {new Date(
                                      transaction.timestamp
                                    ).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3">
                                <div className="text-right">
                                  <div className="flex items-center space-x-1">
                                    <span className="text-sm font-semibold text-green-600">
                                      +{transaction.credits}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                      credits
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-end space-x-1">
                                    <IndianRupee className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-sm font-medium">
                                      {transaction.amount}
                                    </span>
                                  </div>
                                </div>
                                <Eye className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div>
            <CreditDisplay />
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setIsEditProfileOpen(true)}
                >
                  <Settings className="mr-2 h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Edit Profile
                </Button>
               <Button
  variant="outline"
  className="w-full justify-start"
  onClick={() => setOpenBilling(true)}
>
  <CreditCard className="mr-2 h-4 w-4 text-green-600 dark:text-green-400" />
  Payment Methods
</Button>


                <Button variant="outline" className="w-full justify-start ml text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors" onClick={handleSignOut} >
                  <LogOut className="ml-2 h-5 w-5 text-red-600" />
                  <h5 className="ml-3 font-medium">Sign Out</h5>
                </Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>

      {/* Transaction Details Dialog */}
      <TransactionDetailsDialog
        transaction={selectedTransaction}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />

      {/* Edit Profile Dialog */}
      <EditProfileDialog
        open={isEditProfileOpen}
        onOpenChange={setIsEditProfileOpen}
      />

{openBilling && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50 px-4">

    <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">

      {/* Close */}
      <button
        onClick={() => setOpenBilling(false)}
        className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 text-lg"
      >
        ✕
      </button>

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-8 text-white">
        <h2 className="text-2xl font-bold tracking-wide">
          E-Library Premium
        </h2>
        <p className="text-sm opacity-90 mt-1">
          Unlock full legal research power
        </p>
      </div>

      {/* Body */}
      <div className="p-8">

        {/* Pricing */}
        <div className="text-center mb-6">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            MOST POPULAR
          </span>

          <div className="flex items-end justify-center gap-2">
            <span className="text-4xl font-bold text-gray-900">₹499</span>
            <span className="text-gray-500 mb-1">/ month</span>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="text-green-500">✔</span>
            Unlimited Case Law Access
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="text-green-500">✔</span>
            Advanced AI Search
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="text-green-500">✔</span>
            Download & Print Documents
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="text-green-500">✔</span>
            Priority Support
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handlePayment}
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
        >
          Pay Securely with Razorpay
        </button>

        {/* Security Info */}
        <div className="mt-5 text-center text-xs text-gray-400">
          🔒 256-bit encrypted secure payment powered by Razorpay
        </div>

      </div>
    </div>
  </div>
)}


    </div>
  );
}

