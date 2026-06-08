"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  BookOpen,
  User,
  Moon,
  Sun,
  LogIn,
  LogOut,
  Menu,
  X} from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [pathname]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    setIsLoggedIn(false);
    router.replace("/");
  };

  const handleHomeClick = () => {
    const token = sessionStorage.getItem("token");
    router.push(token ? "/home" : "/dashboard");
  };

  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 w-full h-14 sm:h-16 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" />
    );
  }

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-gray-200/40
        dark:border-gray-700/40
        bg-white/80
        dark:bg-gray-900/80
        backdrop-blur-xl
        supports-[backdrop-filter]:bg-white/70
        dark:supports-[backdrop-filter]:bg-gray-900/70
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-2
          sm:px-4
          md:px-6
          lg:px-8
          xl:px-10">
            
        <div
          className="
            flex
            items-center
            justify-between
            h-14
            sm:h-16
            gap-2
          "
        >
          {/* Logo */}
          <div
            onClick={handleHomeClick}
            className="
              flex
              items-center
              gap-2
              sm:gap-3
              cursor-pointer
              min-w-0
              flex-1
            "
          >
            <div
              className="
                w-8 h-8
                sm:w-10 sm:h-10
                lg:w-11 lg:h-11
                rounded-xl
                bg-gradient-to-r
                from-blue-600
                to-purple-600
                flex
                items-center
                justify-center
                shadow-md
                shrink-0
              "
            >
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>

            <div className="min-w-0">
              <h1
                className="
                  font-bold
                  truncate
                  text-sm
                  sm:text-lg
                  md:text-xl
                  bg-gradient-to-r
                  from-blue-600
                  to-purple-600
                  bg-clip-text
                  text-transparent
                "
              >
                E-Library
              </h1>

              <p
                className="
                  hidden
                  sm:block
                  text-[10px]
                  md:text-xs
                  text-gray-500
                  dark:text-gray-400
                  truncate
                "
              >
                by iTax Easy
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div
            className="
              hidden
              md:flex
              items-center
              gap-2
              lg:gap-3
              shrink-0
            "
          >
            {/* Theme Toggle */}
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="
                w-9 h-9
                lg:w-10 lg:h-10
                rounded-xl
                flex
                items-center
                justify-center
                border
                border-gray-200
                dark:border-gray-700
                hover:bg-gray-100
                dark:hover:bg-gray-800
                transition-all
              "
            >
              {theme === "dark" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            {isLoggedIn ? (
              <>
                <button
                  onClick={() => router.push("/profile")}
                  className="
                    flex
                    items-center
                    gap-2
                    px-3
                    lg:px-4
                    h-9
                    lg:h-10
                    rounded-xl
                    text-sm
                    text-white
                    whitespace-nowrap
                    bg-gradient-to-r
                    from-blue-600
                    to-purple-600
                    shadow-md
                    hover:shadow-lg
                    hover:scale-[1.02]
                    transition-all
                  "
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="
                    flex
                    items-center
                    gap-2
                    px-3
                    lg:px-4
                    h-9
                    lg:h-10
                    rounded-xl
                    text-sm
                    whitespace-nowrap
                    border
                    border-red-300
                    text-red-600
                    hover:bg-red-50
                    dark:hover:bg-red-900/20
                    transition-all
                  "
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => router.push("/auth/signin")}
                className="
                  flex
                  items-center
                  gap-2
                  px-4
                  h-9
                  lg:h-10
                  rounded-xl
                  text-sm
                  text-white
                  bg-gradient-to-r
                  from-blue-600
                  to-purple-600
                  shadow-md
                  hover:shadow-lg
                  hover:scale-[1.02]
                  transition-all
                "
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="
                w-9 h-9
                rounded-lg
                flex
                items-center
                justify-center
                border
                border-gray-200
                dark:border-gray-700
              "
            >
              {theme === "dark" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={() =>
                setMobileMenuOpen(!mobileMenuOpen)
              }
              className="
                w-9 h-9
                rounded-lg
                flex
                items-center
                justify-center
                border
                border-gray-200
                dark:border-gray-700
              "
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className="
              md:hidden
              pb-4
              pt-2
              border-t
              border-gray-200
              dark:border-gray-700
            "
          >
            <div className="flex flex-col gap-3">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => {
                      router.push("/profile");
                      setMobileMenuOpen(false);
                    }}
                    className="
                      w-full
                      h-11
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      gap-2
                      text-sm
                      font-medium
                      text-white
                      bg-gradient-to-r
                      from-blue-600
                      to-purple-600
                    "
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </button>

                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="
                      w-full
                      h-11
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      gap-2
                      text-sm
                      font-medium
                      border
                      border-red-300
                      text-red-600
                    "
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    router.push("/auth/signin");
                    setMobileMenuOpen(false);
                  }}
                  className="
                    w-full
                    h-11
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    gap-2
                    text-sm
                    font-medium
                    text-white
                    bg-gradient-to-r
                    from-blue-600
                    to-purple-600
                  "
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}