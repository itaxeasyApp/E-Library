// "use client";

// import {useRouter} from "next/navigation";
// import {Button} from "@/components/ui/button";
// import {Badge} from "@/components/ui/badge";
// import {BookOpen, User, Moon, Sun, LogOut, LogIn} from "lucide-react";
//  import {useAuth} from "@/components/auth-provider";
// import {useTheme} from "next-themes";

// export default function Navbar() {
//   // const {user, logout} = useAuth();
//   const {theme, setTheme} = useTheme();
//   const router = useRouter();

//   return (
//     <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo - always displayed */}
//           <div
//             className="flex items-center space-x-3 cursor-pointer group"
//             onClick={() => router.push("/")}
//           >
//             <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
//               <BookOpen className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                 E-Library
//               </h1>
//               <p className="text-xs text-gray-500 dark:text-gray-400">
//                 by iTax Easy
//               </p>
//             </div>
//           </div>

//           {/* Actions based on authentication state */}
//           <div className="flex items-center space-x-4">
//             {/* Theme toggle - always visible */}
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//             >
//               <Sun className="w-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
//               <Moon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
//             </Button>

//             {
//             user ? (
//               /* Logged-in user actions */
//               <>
//                 <Badge
//                   variant="secondary"
//                   className="hidden sm:flex items-center group cursor-pointer"
//                   onClick={() => router.push("/profile")}
//                 >
//                   <User className="w-3 h-3 mr-1" />
//                   {user.displayName || "User"}
//                 </Badge>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => user.id && logout(user.id)}
//                 >
//                   <LogOut className="w-4 h-4 mr-2" />
//                   Sign Out
//                 </Button>
//               </>
//             ) : (
//               /* Guest actions */
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => router.push("/auth/signin")}
//               >
//                 <LogIn className="w-4 h-4 mr-2" />
//                 Sign In
//               </Button>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, User, Moon, Sun, LogIn, LogOut } from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = sessionStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [pathname]);

  if (!mounted) return null;

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    setIsLoggedIn(false);
    router.replace("/dashboard");
  };

  const handleHomeClick = () => {
    const token = sessionStorage.getItem("token");
    router.push(token ? "/home" : "/dashboard");
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-gray-200/40 dark:border-gray-700/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          {/* Logo Section */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={handleHomeClick}
          >
            <div className="w-11 h-11 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                E-Library
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                by iTax Easy
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            {/* Theme Toggle */}
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
            >
              <Sun className="w-4 h-4 dark:hidden" />
              <Moon className="w-4 h-4 hidden dark:block" />
            </button>

            {isLoggedIn ? (
              <>
                {/* Profile Button */}
                <button
                  onClick={() => router.push("/profile")}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg hover:scale-[1.03] transition-all duration-300"
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => router.push("/auth/signin")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg hover:scale-[1.03] transition-all duration-300"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}