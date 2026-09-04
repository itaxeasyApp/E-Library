// "use client";

// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
// } from "react";
// import { setCookie, deleteCookie, getCookie } from "cookies-next";

// import {AuthService} from "@/lib/helper/apiCallFunc";
// import {useRouter} from "next/navigation";
// import {jwtDecode, JwtPayload} from "jwt-decode"; // ✅ fixed import

// export type User = {
//   id: string;
//   email: string;
//   displayName: string;
//   role: string;
//   isVerified?: boolean;
//   isActive?: boolean;
//   credits?: number; // Changed from string to number
//   lastLoggedin: string;
// };

// type ApiResponse<T = any> = {
//   success: boolean;
//   token: string;
//   user: T;
//   message: string;
// };

// export type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   error: string | null;
//   access_token: string | null;
//   login: (email: string, password: string) => Promise<ApiResponse>;
//   logout: (id: string) => Promise<void>;
//   register: (data: {
//     email: string;
//     password: string;
//     displayName: string;
//     role?: string;
//   }) => Promise<boolean>;
//   verifyOtp: (email: string, otp: string) => Promise<boolean>;
//   requestPasswordReset: (email: string) => Promise<boolean>;
//   resetPassword: (
//     email: string,
//     otp: string,
//     password: string
//   ) => Promise<boolean>;
//   updateProfile: (data: {
//     email: string;
//     displayName: string;
//     role: string;
//   }) => Promise<ApiResponse>;
//   getTransactions: () => Promise<any[]>;
//   refreshUser: () => Promise<User | null>; // ✅ return type matches setUser
//   isTokenValid: () => boolean; // Utility to check if current token is valid
//   useCredits: (amount: number) => Promise<void>; // Credit usage function
//   addCredits: (amount: number) => Promise<void>; // Credit addition function
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };

// export const AuthProvider: React.FC<{children: React.ReactNode}> = ({
//   children,
// }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [access_token, setAccess_token] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const router = useRouter();
// //************* Storing token in cookies**************** */
//   // const saveToken = useCallback((token: string) => {
//   //   setAccess_token(token);
//   //   setCookie("token", token, {
//   //     httpOnly: process.env.NODE_ENV === "production",
//   //     secure: process.env.NODE_ENV === "production",
//   //     sameSite: "strict",
//   //     path: "/",
//   //     maxAge: 60 * 60 * 24 * 2, // 2 days as requested
//   //   }); // remove my me AC
//   // }, []);
//   //************** Storing token in session so it is more secure************** */
//   const saveToken = useCallback((token: string) => {
//   setAccess_token(token);
//   sessionStorage.setItem("token", token); // ✅ store in sessionStorage
// }, []);


//   const refreshUser = useCallback(async (): Promise<User | null> => {
//     const token = sessionStorage.getItem("token") as string | undefined;
//     if (!token) {
//       console.log("No token found in session Storage");
//       return null;
//     }

//     // First, validate the token before continuing
//     try {
//       const decoded = jwtDecode<JwtPayload & Partial<User>>(token);

//       // Check if token is expired
//       if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
//         console.log("Token expired:", new Date(decoded.exp! * 1000));
//         sessionStorage.removeItem("token");
//         return null;
//       }

//       // Token is valid, extend it
//       (token);
//     } catch (tokenError) {
//       console.error("Invalid token:", tokenError);
//       sessionStorage.removeItem("token");
//       return null;
//     }

//     try {
//       setLoading(true);

//       // First try to get the latest user data from the server
//       try {
//         if (user?.id) {
//           console.log("Refreshing user data for ID:", user.id);
//           const response = await AuthService.getUser(user.id);
//           console.log("User API response:", response);

//           if (response.success && response.data) {
//             const userData = response.data as User;
//             console.log(
//               "Raw user data from API:",
//               userData,
//               "Credits type:",
//               typeof userData.credits
//             );

//             // Ensure credits is stored as a number
//             if (userData.credits !== undefined) {
//               userData.credits =
//                 typeof userData.credits === "number"
//                   ? userData.credits
//                   : parseInt(String(userData.credits)) || 0;
//               console.log("Processed credits value:", userData.credits);
//             } else {
//               console.log("Credits field is undefined in API response");
//               userData.credits = 0;
//             }

//             console.log("User data refreshed from server:", userData);
//             setUser(userData);
//             return userData;
//           } else {
//             console.log("API response failed or contains no data");
//           }
//         } else {
//           console.log("No user ID available for refresh");
//         }
//       } catch (serverError) {
//         console.error(
//           "Failed to get user data from server, falling back to token:",
//           serverError
//         );
//       }

//       // Fallback to token data
//       const decoded = jwtDecode<JwtPayload & Partial<User>>(token); // ✅ allow optional properties

//       // Check token expiration with detailed logging
//       if (!decoded.exp) {
//         console.error("Token missing expiration");
//         throw new Error("Invalid token: missing expiration");
//       }

//       const expiryTime = decoded.exp * 1000;
//       const currentTime = Date.now();
//       const timeRemaining = expiryTime - currentTime;

//       // If token is expired or expires in less than 5 minutes
//       if (timeRemaining <= 0) {
//         console.error(
//           `Token expired at ${new Date(
//             expiryTime
//           ).toLocaleString()}, ${Math.abs(
//             Math.round(timeRemaining / 1000 / 60)
//           )} minutes ago`
//         );
//         throw new Error("Token expired");
//       }

//       // Log warning if token expires soon (less than 30 minutes)
//       if (timeRemaining < 30 * 60 * 1000) {
//         console.warn(
//           `Token expires soon: ${Math.round(
//             timeRemaining / 1000 / 60
//           )} minutes remaining`
//         );
//       }

//       const userData = {
//         id: decoded.id as string,
//         displayName: decoded.displayName as string,
//         email: decoded.email as string,
//         isActive: decoded.isActive,
//         lastLoggedin: decoded.lastLoggedin as string,
//         isVerified: decoded.isVerified,
//         role: decoded.role as string,
//         credits: decoded.credits,
//       };

//       // Update the current user
//       setUser(userData);
//       return userData;
//     } catch (err) {
//       console.error("JWT decode error:", err);
//       return null;
//     } finally {
//       setLoading(false);
//     }
//   }, [saveToken, user?.id]);

//   useEffect(() => {
//   const fetchUser = async () => {
//     try {
//       const userData = await refreshUser();

//       // If no user data is returned (token invalid/expired), clear auth state
//       if (!userData) {
//         // Clear any existing tokens and user data
//         sessionStorage.removeItem("token");
//         setAccess_token(null);
//         setUser(null);

//         // ✅ Only redirect if not on public routes
//         const publicRoutes = [ "/","/auth/signin", "/auth/register"];

//         if (!publicRoutes.includes(window.location.pathname)) {
//           router.push("/auth/signin");
//         }
//       } else {
//         setUser(userData);
//       }
//     } catch (error) {
//       console.error("Error during auth refresh:", error);
//       // Clear auth state on error
//       sessionStorage.removeItem("token");
//       setAccess_token(null);
//       setUser(null);

//       // ✅ Only redirect if not on public routes
//       const publicRoutes = ["/", "/auth/signin", "/auth/register"];
//       if (!publicRoutes.includes(window.location.pathname)) {
//         router.push("/auth/signin");
//       }
//     }
//   };

//   fetchUser();

//   // Setup periodic token validation (every 5 minutes)
//   const tokenValidator = setInterval(fetchUser, 5 * 60 * 1000);

//   return () => clearInterval(tokenValidator);
// }, [refreshUser, router]);

//   const login = async (
//     email: string,
//     password: string
//   ): Promise<ApiResponse<User | null>> => {
//     setError(null);
//     try {
//       const res = (await AuthService.login(
//         email,
//         password
//       )) as ApiResponse<User>;

//       if (!res.success && !res.user) {
//         setError(res.message || "Login failed");
//         return {
//           ...res,
//           user: null, // ensure user is null on failure
//         };
//       }

//       if (!res.user?.isVerified) {
//         setError("Account not verified. Please enter OTP.");
//         return {
//           ...res,
//           user: null, // optional, failure case
//         };
//       }

//       // success case
//       setUser(res.user);
//       if (res.token) saveToken(res.token);
//       // router.push("/");
//       router.replace("/dashboard");

//       return res;
//     } catch (err: any) {
//       setError(err.message || "Login error");
//       return {
//         success: false,
//         message: err.message || "Login error",
//         user: null,
//         token: "",
//       };
//     }
//   };

//   // const logout = async (id: string): Promise<void> => {
//   //   setLoading(true);
//   //   try {
//   //     // Try to call the logout API, but proceed with local logout even if it fails
//   //     try {
//   //       const res = (await AuthService.logout(id)) as ApiResponse<null>;
//   //       if (!res.success) {
//   //         console.warn("API logout returned error:", res.message);
//   //         // Continue with logout process anyway
//   //       }
//   //     } catch (apiError) {
//   //       console.error("API logout error:", apiError);
//   //       // Continue with logout process anyway
//   //     }

//   //     // Always clear local state regardless of API response
//   //     setUser(null);
//   //     setAccess_token(null);

//   //     // Clear all auth cookies
//   //     sessionStorage.removeItem("token");

//   //     // Redirect to sign-in page
//   //     router.push("/auth/signin");
//   //   } catch (err) {
//   //     console.error("Logout error:", err);
//   //     // Still attempt to clear cookies on error
//   //     sessionStorage.removeItem("token");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

// const logout = async (id: string): Promise<void> => {
//   setLoading(true);
//   try {
//     try {
//       await AuthService.logout(id);
//     } catch (apiError) {
//       console.warn("Logout API failed, continuing local logout");
//     }

//     // Clear local state
//     setUser(null);
//     setAccess_token(null);
//     sessionStorage.removeItem("token");

//     // 🚀 Move to Landing Page
//     router.replace("/");

//   } catch (err) {
//     console.error("Logout error:", err);
//     sessionStorage.removeItem("token");
//     router.replace("/");
//   } finally {
//     setLoading(false);
//   }
// };


//   const register = async (data: {
//     email: string;
//     password: string;
//     displayName: string;
//     role?: string;
//   }) => {
//     setError(null);
//     try {
//       const res = (await AuthService.register(data)) as ApiResponse<null>;
//       if (!res.success) setError(res.message || "Registration failed");
//       return res.success;
//     } catch (err: any) {
//       setError(err.message || "Registration error");
//       return false;
//     }
//   };

//   const verifyOtp = async (email: string, otp: string) => {
//     setError(null);
//     try {
//       const res = (await AuthService.verifyOtp(
//         email,
//         otp
//       )) as ApiResponse<User>;
//       if (!res.success) {
//         setError(res.message || "Invalid OTP");
//         return false;
//       }
//       if (res.user) {
//         setUser(res.user);
//         saveToken(res.token);
//         // router.push("/");
//         router.replace("/dashboard");
//       }
//       return true;
//     } catch (err: any) {
//       setError(err.message || "OTP verification error");
//       return false;
//     }
//   };

//   const requestPasswordReset = async (email: string) => {
//     setError(null);
//     try {
//       const res = (await AuthService.requestPasswordResetOtp(
//         email
//       )) as ApiResponse<null>;
//       if (!res.success) setError(res.message || "Failed to send OTP");
//       return res.success;
//     } catch (err: any) {
//       setError(err.message || "Request password reset error");
//       return false;
//     }
//   };

//   const resetPassword = async (
//     email: string,
//     otp: string,
//     password: string
//   ) => {
//     setError(null);
//     try {
//       const res = (await AuthService.resetPassword(
//         email,
//         otp,
//         password
//       )) as ApiResponse<null>;
//       if (!res.success) setError(res.message || "Reset password failed");
//       return res.success;
//     } catch (err: any) {
//       setError(err.message || "Reset password error");
//       return false;
//     }
//   };

//   const updateProfile = async (data: {
//     email: string;
//     displayName: string;
//     role: string;
//   }) => {
//     setError(null);
//     if (!user?.id) {
//       setError("User not authenticated");
//       return false;
//     }

//     try {
//       setLoading(true);
//       const res = (await AuthService.updateUser(
//         user.id,
//         data
//       )) as ApiResponse<User>;

//       if (!res.success && res.message.includes("OTP")) {
//         setError(res.message || "OTP verification required");
//         return res;
//       }

//       if (!res.success) {
//         setError(res.message || "Profile update failed");
//         return res;
//       }

//       // Update local user state with new data
//       if (res.user) {
//         setUser((prevUser) => ({
//           ...prevUser!,
//           ...res.user,
//         }));
//       }

//       return res;
//     } catch (err: any) {
//       setError(err.message || "Profile update error");
//       return err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getTransactions = useCallback(async () => {
//     setError(null);
//     if (!user?.id) {
//       setError("User not authenticated");
//       return [];
//     }

//     try {
//       setLoading(true);
//       const response = await AuthService.getTransactions(user.id);

//       if (!response.success) {
//         setError(response.message || "Failed to fetch transactions");
//         return [];
//       }

//       return response.data ? (response.data as any[]) : [];
//     } catch (err: any) {
//       setError(err.message || "Error fetching transactions");
//       console.error("Transaction fetch error:", err);
//       return [];
//     } finally {
//       setLoading(false);
//     }
//   }, [user?.id, setError, setLoading]); // Add dependencies

//   // Utility function to check if the token is valid
//   const isTokenValid = useCallback((): boolean => {
//     try {
//       const token = sessionStorage.getItem("token") as string | undefined;
//       if (!token) return false;

//       const decoded = jwtDecode<JwtPayload>(token);

//       // Check if token is expired
//       if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
//         console.log("Token validation failed: Token expired");
//         return false;
//       }

//       return true;
//     } catch (error) {
//       console.error("Token validation error:", error);
//       return false;
//     }
//   }, []);

//   // Credit management functions
//   const useCredits = useCallback(
//     async (amount: number): Promise<void> => {
//       if (!user?.id) {
//         throw new Error("User not authenticated");
//       }

//       if (!user.credits || user.credits < amount) {
//         throw new Error(
//           `Insufficient credits. You need ${amount} credits but have ${
//             user.credits || 0
//           }.`
//         );
//       }

//       try {
//         // Update credits in the backend
//         const response = await AuthService.updateUser(user.id, {
//           credits: user.credits - amount,
//         });

//         if (!response.success) {
//           throw new Error(response.message || "Failed to update credits");
//         }

//         // The response.data contains the actual response from the API
//         const apiData = response.data as any;

//         // Save the new token if provided
//         if (apiData?.token) {
//           saveToken(apiData.token);
//         }

//         // Update local user state with the response data
//         if (apiData?.user) {
//           setUser((prevUser) =>
//             prevUser
//               ? {
//                   ...prevUser,
//                   ...apiData.user,
//                   credits: apiData.user.credits,
//                 }
//               : null
//           );
//         } else {
//           // Fallback to manual update if user data not in response
//           setUser((prevUser) =>
//             prevUser
//               ? {
//                   ...prevUser,
//                   credits: (prevUser.credits || 0) - amount,
//                 }
//               : null
//           );
//         }
//       } catch (error) {
//         console.error("Error using credits:", error);
//         throw error;
//       }
//     },
//     [user]
//   );

//   const addCredits = useCallback(
//     async (amount: number): Promise<void> => {
//       if (!user?.id) {
//         throw new Error("User not authenticated");
//       }

//       try {
//         // Update credits in the backend
//         const response = await AuthService.updateUser(user.id, {
//           credits: (user.credits || 0) + amount,
//         });

//         if (!response.success) {
//           throw new Error(response.message || "Failed to add credits");
//         }

//         // The response.data contains the actual response from the API
//         const apiData = response.data as any;

//         // Save the new token if provided
//         if (apiData?.token) {
//           saveToken(apiData.token);
//         }

//         // Update local user state with the response data
//         if (apiData?.user) {
//           setUser((prevUser) =>
//             prevUser
//               ? {
//                   ...prevUser,
//                   ...apiData.user,
//                   credits: apiData.user.credits,
//                 }
//               : null
//           );
//         } else {
//           // Fallback to manual update if user data not in response
//           setUser((prevUser) =>
//             prevUser
//               ? {
//                   ...prevUser,
//                   credits: (prevUser.credits || 0) + amount,
//                 }
//               : null
//           );
//         }
//       } catch (error) {
//         console.error("Error adding credits:", error);
//         throw error;
//       }
//     },
//     [user]
//   );

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         error,
//         access_token,
//         loading,
//         login,
//         logout,
//         register,
//         verifyOtp,
//         requestPasswordReset,
//         resetPassword,
//         updateProfile,
//         getTransactions,
//         refreshUser,
//         isTokenValid, // Added token validation utility
//         useCredits, // Credit management functions
//         addCredits,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuthContext = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error("useAuthContext must be used within an AuthProvider");
//   }
//   return context;
// };


"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { AuthService } from "@/lib/helper/apiCallFunc";
import { useRouter } from "next/navigation";
import { jwtDecode, JwtPayload } from "jwt-decode";

export type User = {
  id: string;
  email: string;
  displayName: string;
  role: string;
  isVerified?: boolean;
  isActive?: boolean;
  credits?: number;
  lastLoggedin: string;
};

type ApiResponse<T = any> = {
  success: boolean;
  token: string;
  user: T;
  message: string;
};

export type AuthContextType = {
  user: User | null;
  loading: boolean;
  error: string | null;
  access_token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<ApiResponse>;
  logout: (id: string) => Promise<void>;
  register: (data: any) => Promise<boolean>;
  verifyOtp: (email: string, otp: string) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<boolean>;
  resetPassword: (
    email: string,
    otp: string,
    password: string
  ) => Promise<boolean>;
  updateProfile: (data: any) => Promise<ApiResponse>;
  getTransactions: () => Promise<any[]>;
  refreshUser: () => Promise<User | null>;
  isTokenValid: () => boolean;
  useCredits: (amount: number) => Promise<void>;
  addCredits: (amount: number) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [access_token, setAccess_token] = useState<string | null>(null);
  const [loading, setLoading] = useState(true); // 🔥 important
  const [error, setError] = useState<string | null>(null);

  /* =====================================================
     TOKEN SAVE
  ===================================================== */

  const saveToken = useCallback((token: string) => {
    setAccess_token(token);
    sessionStorage.setItem("token", token);
  }, []);

  const clearAuth = useCallback(() => {
    sessionStorage.removeItem("token");
    setUser(null);
    setAccess_token(null);
  }, []);

  /* =====================================================
     REFRESH USER
  ===================================================== */

  const refreshUser = useCallback(async (): Promise<User | null> => {
    const token = sessionStorage.getItem("token");
    if (!token) return null;

    try {
      const decoded = jwtDecode<JwtPayload & Partial<User>>(token);

      if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
        clearAuth();
        return null;
      }

      const restoredUser: User = {
        id: decoded.id as string,
        displayName: decoded.displayName as string,
        email: decoded.email as string,
        role: decoded.role as string,
        credits: Number(decoded.credits || 0),
        isVerified: decoded.isVerified,
        isActive: decoded.isActive,
        lastLoggedin: decoded.lastLoggedin as string,
      };

      setUser(restoredUser);
      setAccess_token(token);

      return restoredUser;
    } catch {
      clearAuth();
      return null;
    }
  }, [clearAuth]);

  /* =====================================================
     INIT ON REFRESH
  ===================================================== */

  // useEffect(() => {
  //   const initAuth = async () => {
  //     const restored = await refreshUser();
  //     setLoading(false);

  //     // 🔥 ONLY redirect if user is null AND current page is protected
  //     if (!restored) {
  //       const publicRoutes = ["/", "/auth/signin", "/auth/register"];
  //       if (!publicRoutes.includes(window.location.pathname)) {
  //         router.replace("/");
  //       }
  //     }
  //   };

  //   initAuth();
  // }, [refreshUser, router]);

useEffect(() => {
  const init = async () => {
    const restored = await refreshUser();
    setLoading(false);

    if (!restored) {
      clearAuth();
    }
  };

  init();
}, [refreshUser]);

  /* =====================================================
     LOGIN
  ===================================================== */

  const login = async (
    email: string,
    password: string
  ): Promise<ApiResponse<User | null>> => {
    setError(null);

    try {
      const res = (await AuthService.login(
        email,
        password
      )) as ApiResponse<User>;

      if (!res.success || !res.user) {
        setError(res.message || "Login failed");
        return { ...res, user: null };
      }

      setUser(res.user);
      if (res.token) saveToken(res.token);

      router.replace("/dashboard");

      return res;
    } catch (err: any) {
      setError(err.message || "Login error");
      return {
        success: false,
        message: err.message,
        token: "",
        user: null,
      };
    }
  };

  /* =====================================================
     LOGOUT
  ===================================================== */

  // const logout = async (id: string): Promise<void> => {
  //   try {
  //     await AuthService.logout(id);
  //   } catch {}

  //   clearAuth();

  //   // 🔥 HARD REDIRECT (No router cache issue)
  //   window.location.href = "/";
  // };

const logout = async (id: string): Promise<void> => {
  try {
    await AuthService.logout(id);
  } catch {}

  // 🔥 1. Clear everything
  sessionStorage.removeItem("token");
  setUser(null);
  setAccess_token(null);

  // 🔥 2. Hard redirect (NO router)
  window.location.replace("/");
};

  /* =====================================================
     REGISTER + OTP + RESET (UNCHANGED)
  ===================================================== */

  const register = async (data: any) => {
    try {
      const res = (await AuthService.register(data)) as any;
      if (!res.success) {
        setError(res.message || "Registration failed");
        return false;
      }
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  };

  const verifyOtp = async (email: string, otp: string) => {
    try {
      const res = (await AuthService.verifyOtp(email, otp)) as any;
      if (!res.success) {
        setError(res.message || "Verification failed");
        return false;
      }

      setUser(res.user);
      saveToken(res.token);
      router.replace("/dashboard");

      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  };

  const requestPasswordReset = async (email: string) => {
    try {
      const res = (await AuthService.requestPasswordResetOtp(email)) as any;
      if (!res.success) {
        setError(res.message || "Request failed");
        return false;
      }
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  };

  const resetPassword = async (
    email: string,
    otp: string,
    password: string
  ) => {
    try {
      const res = (await AuthService.resetPassword(email, otp, password)) as any;
      if (!res.success) {
        setError(res.message || "Password reset failed");
        return false;
      }
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  };

  /* =====================================================
     EXTRA METHODS (UNCHANGED)
  ===================================================== */

  const updateProfile = async (data: any): Promise<any> => {
    if (!user?.id) throw new Error("User not authenticated");
    return await AuthService.updateUser(user.id, data);
  };

  const getTransactions = async (): Promise<any[]> => {
    if (!user?.id) {
      return [];
    }
    const res = await AuthService.getTransactions(user.id);
    return Array.isArray(res.data) ? res.data : [];
  };

  const isTokenValid = () => {
    const token = sessionStorage.getItem("token");
    if (!token) return false;

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return !!decoded.exp && decoded.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  };

  // const useCredits = async (amount: number) => {
  //   if (!user?.id) throw new Error("User not authenticated");
  //   await AuthService.updateUser(user.id, {
  //     credits: (user.credits || 0) - amount,
  //   });
  // };

  // const addCredits = async (amount: number) => {
  //   if (!user?.id) throw new Error("User not authenticated");
  //   await AuthService.updateUser(user.id, {
  //     credits: (user.credits || 0) + amount,
  //   });
  // };

  /* =====================================================
     CREDIT MANAGEMENT
  ===================================================== */

  const useCredits = useCallback(
    async (amount: number): Promise<void> => {
      if (!user?.id) {
        throw new Error("User not authenticated");
      }

      if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Invalid credit amount");
      }

      const currentCredits = Number(user.credits ?? 0);

      if (currentCredits < amount) {
        throw new Error(
          `Insufficient credits. You need ${amount} credits but have ${currentCredits}.`
        );
      }

      const newCredits = currentCredits - amount;

      try {
        // Update credits in backend
        const response = await AuthService.updateUser(user.id, {
          credits: newCredits,
        });

        if (!response?.success) {
          throw new Error(
            response?.message || "Failed to update credits"
          );
        }

        /*
         * Keep AuthProvider state synchronized with database.
         * This is important because the next credit operation
         * must use the latest balance.
         */
        const apiData = response?.data as any;

        if (apiData?.token) {
          saveToken(apiData.token);
        }

        if (apiData?.user) {
          const updatedUser = apiData.user as Partial<User>;

          setUser((prevUser) => {
            if (!prevUser) return null;

            return {
              ...prevUser,
              ...updatedUser,
              credits: Number(updatedUser.credits ?? newCredits),
            };
          });
        } else {
          // Safe fallback when API does not return user data
          setUser((prevUser) => {
            if (!prevUser) return null;

            return {
              ...prevUser,
              credits: newCredits,
            };
          });
        }
      } catch (error) {
        console.error("Error using credits:", error);
        throw error;
      }
    },
    [user, saveToken]
  );

  const addCredits = useCallback(
    async (amount: number): Promise<void> => {
      if (!user?.id) {
        throw new Error("User not authenticated");
      }

      if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Invalid credit amount");
      }

      const currentCredits = Number(user.credits ?? 0);
      const newCredits = currentCredits + amount;

      try {
        // Update credits in backend
        const response = await AuthService.updateUser(user.id, {
          credits: newCredits,
        });

        if (!response?.success) {
          throw new Error(
            response?.message || "Failed to add credits"
          );
        }

        /*
         * Keep AuthProvider state synchronized with database.
         */
        const apiData = response?.data as any;

        if (apiData?.token) {
          saveToken(apiData.token);
        }

        if (apiData?.user) {
          const updatedUser = apiData.user as Partial<User>;

          setUser((prevUser) => {
            if (!prevUser) return null;

            return {
              ...prevUser,
              ...updatedUser,
              credits: Number(updatedUser.credits ?? newCredits),
            };
          });
        } else {
          // Safe fallback when API does not return user data
          setUser((prevUser) => {
            if (!prevUser) return null;

            return {
              ...prevUser,
              credits: newCredits,
            };
          });
        }
      } catch (error) {
        console.error("Error adding credits:", error);
        throw error;
      }
    },
    [user, saveToken]
  );



  return (
    <AuthContext.Provider
      value={{
        user,
        error,
        access_token,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        verifyOtp,
        requestPasswordReset,
        resetPassword,
        updateProfile,
        getTransactions,
        refreshUser,
        isTokenValid,
        useCredits,
        addCredits,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};