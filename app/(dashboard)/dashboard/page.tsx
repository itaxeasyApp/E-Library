// "use client";

// import {useAuth} from "@/components/auth-provider";
// import {CreditDisplay} from "@/components/credit-system/credit-display";
// import {Button} from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {useRouter} from "next/navigation";
// import {Search, FileText, Scale, User, Coins} from "lucide-react";
// import { useEffect } from "react";

// export default function DashboardPage() {
//   const {user, access_token, loading} = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     if (!user || !access_token) return router.push("/");
//   }, [user, access_token]);

//   return (
//     <div className="container mx-auto py-8">
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold">Dashboard</h1>
//           <p className="text-muted-foreground">
//             Welcome back, {user?.displayName}
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div className="md:col-span-3">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//               <Card>
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-sm font-medium">
//                     Case Laws
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">1,245</div>
//                   <p className="text-xs text-muted-foreground">
//                     +5% from last month
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-sm font-medium">
//                     Documents
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">342</div>
//                   <p className="text-xs text-muted-foreground">
//                     +12% from last month
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-sm font-medium">
//                     Searches
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">56</div>
//                   <p className="text-xs text-muted-foreground">
//                     +2% from last month
//                   </p>
//                 </CardContent>
//               </Card>
//             </div>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Quick Access</CardTitle>
//                 <CardDescription>
//                   Access frequently used features
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//                   <Button
//                     variant="outline"
//                     className="h-auto py-6 flex flex-col items-center justify-center"
//                     onClick={() => router.push("/case-laws")}
//                   >
//                     <Search className="h-6 w-6 mb-2" />
//                     <span>Case Law Search</span>
//                   </Button>
//                   <Button
//                     variant="outline"
//                     className="h-auto py-6 flex flex-col items-center justify-center"
//                     onClick={() => router.push("/documents")}
//                   >
//                     <FileText className="h-6 w-6 mb-2" />
//                     <span>Documents</span>
//                   </Button>
//                   <Button
//                     variant="outline"
//                     className="h-auto py-6 flex flex-col items-center justify-center"
//                     onClick={() => router.push("/valuation")}
//                   >
//                     <Scale className="h-6 w-6 mb-2" />
//                     <span>Valuation</span>
//                   </Button>
//                   <Button
//                     variant="outline"
//                     className="h-auto py-6 flex flex-col items-center justify-center"
//                     onClick={() => router.push("/profile")}
//                   >
//                     <User className="h-6 w-6 mb-2" />
//                     <span>Profile</span>
//                   </Button>
//                   <Button
//                     variant="outline"
//                     className="h-auto py-6 flex flex-col items-center justify-center"
//                     onClick={() => router.push("/test-credits")}
//                   >
//                     <Coins className="h-6 w-6 mb-2" />
//                     <span>Test Credits</span>
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           <div>
//             <CreditDisplay />

//             <Card className="mt-6">
//               <CardHeader>
//                 <CardTitle className="text-lg">Recent Activity</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   <div className="flex items-center">
//                     <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
//                     <div className="flex-1">
//                       <p className="text-sm">Searched for "Section 68"</p>
//                       <p className="text-xs text-muted-foreground">
//                         2 hours ago
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-center">
//                     <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
//                     <div className="flex-1">
//                       <p className="text-sm">
//                         Viewed document "Partnership Deed"
//                       </p>
//                       <p className="text-xs text-muted-foreground">Yesterday</p>
//                     </div>
//                   </div>
//                   <div className="flex items-center">
//                     <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
//                     <div className="flex-1">
//                       <p className="text-sm">Added 50 credits</p>
//                       <p className="text-xs text-muted-foreground">
//                         3 days ago
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
//////////////////////// new modefy code///////////////////////////////////

"use client";
import { useAuth } from "@/components/auth-provider";
import { CreditDisplay } from "@/components/credit-system/credit-display";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { Search, FileText, Scale, User, Coins } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="container mx-auto py-8 px-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent" >
            Dashboard
          </h1>
          <p className="text-muted-foreground">Welcome to the E-Library</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Left Section */}
          <div className="md:col-span-3">
            {/* Top 3 Cards Centered */}
            <div className="flex justify-center gap-6 mb-6">
              <Card className=" w-64 h-30 p-0 bg-emerald-50 dark:bg-emerald-900 shadow-md transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/50">
                <CardHeader className="pb-0">
                  <CardTitle className="text-sm font-medium">Case Laws</CardTitle>
                </CardHeader>
                <CardContent className="py-1">
                  <div className="text-base font-bold">1,245</div>
                  <p className="text-[11px] text-muted-foreground">
                    +5% from last month
                  </p>
                </CardContent>
              </Card>
              <Card className="w-64 h-30 p-0 bg-blue-50 dark:bg-blue-900 shadow-md transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
                <CardHeader className="pb-0">
                  <CardTitle className="text-sm font-medium">Tax Circulars</CardTitle>
                </CardHeader> <CardContent className="py-1"> <div className="text-base font-bold">320
                </div> <p className="text-[11px] text-muted-foreground">+12 new this month</p>
                </CardContent>
              </Card>

              <Card className=" w-64 h-30 p-0 bg-emerald-50 dark:bg-emerald-900 shadow-md transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/50">


                <CardHeader className="pb-0">
                  <CardTitle className="text-sm font-medium">Documents</CardTitle>
                </CardHeader>
                <CardContent className="py-1">
                  <div className="text-base font-bold">342</div>
                  <p className="text-[11px] text-muted-foreground">
                    +12% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="w-64 h-30 p-0  bg-blue-50 dark:bg-blue-900  shadow-md transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
                <CardHeader className="pb-0">
                  <CardTitle className="text-sm font-medium">Searches</CardTitle>
                </CardHeader>
                <CardContent className="py-1">
                  <div className="text-base font-bold">56</div>
                  <p className="text-[11px] text-muted-foreground">
                    +2% from last month
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Access */}
            <Card>
              <CardHeader>

                <CardTitle>Quick Access</CardTitle>
                <CardDescription>
                  Access frequently used features
                </CardDescription>
              </CardHeader>

              <CardContent >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 justify-center ">
                  <Button
                    className="h-auto py-6 flex flex-col items-center justify-center 
                    bg-gradient-to-tr from-gray-100 to-gray-200 
                    text-gray-800 shadow-sm hover:opacity-90 
                    border border-transparent rounded-lg 
                    transition transform hover:-translate-y-1 hover:shadow-lg 
                    active:translate-y-0 active:scale-95 active:border-blue-400"
                            onClick={() => router.push("/case-laws")}
                  >
                    <Search className="h-8 w-8 mb-2 stroke-blue-600 hover:stroke-indigo-600 transition-colors" />

                    <span>Case Law Search</span>
                  </Button>

                  <Button
                    className="h-auto py-6 flex flex-col items-center justify-center 
             bg-gradient-to-tr from-gray-100 to-gray-200 
             text-gray-800 shadow-sm hover:opacity-90 
             border border-transparent rounded-lg 
             transition transform hover:-translate-y-1 hover:shadow-lg 
             active:translate-y-0 active:scale-95 active:border-emerald-400"
                    onClick={() => router.push("/documents")}
                  >
                  <FileText className="h-6 w-6 mb-2 stroke-emerald-600 hover:stroke-teal-600 transition-colors" />

                    <span>Documents</span>
                  </Button>

                  <Button
                    className="h-auto py-6 flex flex-col items-center justify-center 
             bg-gradient-to-tr from-gray-100 to-gray-200 
             text-gray-800 shadow-sm hover:opacity-90 
             border border-transparent rounded-lg 
             transition transform hover:-translate-y-1 hover:shadow-lg 
             active:translate-y-0 active:scale-95 active:border-indigo-400"
                    onClick={() => router.push("/valuation")}
                  >
                    <Scale className="h-6 w-6 mb-2 stroke-indigo-600 hover:stroke-purple-600 transition-colors" />

                    <span>Valuation</span>
                  </Button>

                  <Button
                    className="h-auto py-6 flex flex-col items-center justify-center 
             bg-gradient-to-tr from-gray-100 to-gray-200 
             text-gray-800 shadow-sm hover:opacity-90 
             border border-transparent rounded-lg 
             transition transform hover:-translate-y-1 hover:shadow-lg 
             active:translate-y-0 active:scale-95 active:border-rose-400"
                    onClick={() => router.push("/profile")}
                  >
                    <User className="h-6 w-6 mb-2 stroke-rose-600 hover:stroke-amber-600 transition-colors" />

                    <span>Profile</span>
                  </Button>

                  <Button
                    className="h-auto py-6 flex flex-col items-center justify-center 
             bg-gradient-to-tr from-gray-100 to-gray-200 
             text-gray-800 shadow-sm hover:opacity-90 
             border border-transparent rounded-lg 
             transition transform hover:-translate-y-1 hover:shadow-lg 
             active:translate-y-0 active:scale-95 active:border-amber-400"
                    onClick={() => router.push("/test-credits")}
                  >
                 <Coins className="h-6 w-6 mb-2 stroke-amber-600 hover:stroke-yellow-600 transition-colors" />

                    <span>Test Credits</span>
                  </Button>

                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Section */}
          <div>
            <CreditDisplay />

            <Card className="mt-6">
              <CardHeader >

                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>

              <CardContent >
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                    <div className="flex-1">
                      <p className="text-sm">Searched for "Section 68"</p>
                      <p className="text-xs text-gray-600">2 hours ago</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                    <div className="flex-1">
                      <p className="text-sm">Viewed document "Partnership Deed"</p>
                      <p className="text-xs text-gray-600">Yesterday</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                    <div className="flex-1">
                      <p className="text-sm">Added 50 credits</p>
                      <p className="text-xs text-gray-600">3 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>

            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
