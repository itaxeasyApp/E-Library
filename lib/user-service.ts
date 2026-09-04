// import bcrypt from "bcryptjs"
// import { v4 as uuidv4 } from "uuid"
// import type { UserData, UserRole } from "./auth"

// // In a real application, this would interact with a database
// // For now, we'll use localStorage on the client side
// interface User extends UserData {
//   password: string
// }

// // Default admin user
// const DEFAULT_ADMIN: User = {
//   id: "1",
//   email: "admin@example.com",
//   name: "Admin User",
//   role: "admin",
//   password: "$2a$10$GCxaV7.3hE5lTKIe5xGC3u.Nb8A0jbZvp8MuQpuXiuWVF4vJ7ucUC", // hashed 'password'
//   subscriptionStatus: "active",
//   subscriptionExpiry: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365).toISOString(), // 1 year
// }

// // User management functions
// export async function initUsers(): Promise<void> {
//   if (typeof window !== "undefined") {
//     const users = localStorage.getItem("elibrary_users")
//     if (!users) {
//       localStorage.setItem("elibrary_users", JSON.stringify([DEFAULT_ADMIN]))
//     }
//   }
// }

// export async function getUsers(): Promise<User[]> {
//   if (typeof window !== "undefined") {
//     await initUsers()
//     const users = localStorage.getItem("elibrary_users")
//     return users ? JSON.parse(users) : []
//   }
//   return []
// }

// export async function getUserById(id: string): Promise<User | null> {
//   const users = await getUsers()
//   return users.find((user) => user.id === id) || null
// }

// export async function getUserByEmail(email: string): Promise<User | null> {
//   const users = await getUsers()
//   return users.find((user) => user.email === email) || null
// }

// export async function createUser(
//   email: string,
//   password: string,
//   name: string,
//   role: UserRole = "viewer",
// ): Promise<UserData> {
//   // Check if user already exists
//   const existingUser = await getUserByEmail(email)
//   if (existingUser) {
//     throw new Error("User already exists")
//   }

//   // Hash password
//   const hashedPassword = await bcrypt.hash(password, 10)

//   // Create new user
//   const newUser: User = {
//     id: uuidv4(),
//     email,
//     name,
//     role,
//     password: hashedPassword,
//     subscriptionStatus: "trial",
//     subscriptionExpiry: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(), // 14 days trial
//   }

//   // Save user
//   const users = await getUsers()
//   users.push(newUser)
//   if (typeof window !== "undefined") {
//     localStorage.setItem("elibrary_users", JSON.stringify(users))
//   }

//   // Return user data without password
//   const { password: _, ...userData } = newUser
//   return userData
// }

// export async function updateUser(id: string, data: Partial<Omit<User, "id" | "password">>): Promise<UserData> {
//   const users = await getUsers()
//   const userIndex = users.findIndex((user) => user.id === id)

//   if (userIndex === -1) {
//     throw new Error("User not found")
//   }

//   // Update user data
//   const updatedUser = {
//     ...users[userIndex],
//     ...data,
//   }

//   users[userIndex] = updatedUser
//   if (typeof window !== "undefined") {
//     localStorage.setItem("elibrary_users", JSON.stringify(users))
//   }

//   // Return user data without password
//   const { password: _, ...userData } = updatedUser
//   return userData
// }

// export async function deleteUser(id: string): Promise<void> {
//   const users = await getUsers()
//   const updatedUsers = users.filter((user) => user.id !== id)
//   if (typeof window !== "undefined") {
//     localStorage.setItem("elibrary_users", JSON.stringify(updatedUsers))
//   }
// }

// export async function verifyCredentials(email: string, password: string): Promise<UserData | null> {
//   const user = await getUserByEmail(email)
//   if (!user) return null

//   const isValid = await bcrypt.compare(password, user.password)
//   if (!isValid) return null

//   // Return user data without password
//   const { password: _, ...userData } = user
//   return userData
// }

// export async function changePassword(id: string, currentPassword: string, newPassword: string): Promise<boolean> {
//   const user = await getUserById(id)
//   if (!user) return false

//   const isValid = await bcrypt.compare(currentPassword, user.password)
//   if (!isValid) return false

//   const hashedPassword = await bcrypt.hash(newPassword, 10)

//   const users = await getUsers()
//   const userIndex = users.findIndex((u) => u.id === id)
//   users[userIndex].password = hashedPassword

//   if (typeof window !== "undefined") {
//     localStorage.setItem("elibrary_users", JSON.stringify(users))
//   }

//   return true
// }

import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

/* =====================================================
   LEGACY LOCAL STORAGE USER SERVICE
   =====================================================

   NOTE:
   This service is kept self-contained and does not depend
   on ./auth.

   The current production authentication flow using
   AuthService / API / Prisma is separate from this legacy
   localStorage service.
*/

/* =====================================================
   TYPES
   ===================================================== */

export type UserRole = string;

export interface UserData {
  id: string;
  email: string;
  name: string;
  role: UserRole;

  subscriptionStatus?: string;
  subscriptionExpiry?: string;

  // Kept optional so this legacy service can also represent
  // users that have credits.
  credits?: number;
}

interface User extends UserData {
  password: string;
}

/* =====================================================
   STORAGE KEY
   ===================================================== */

const USERS_STORAGE_KEY = "elibrary_users";

/* =====================================================
   DEFAULT ADMIN USER
   ===================================================== */

const DEFAULT_ADMIN: User = {
  id: "1",
  email: "admin@example.com",
  name: "Admin User",
  role: "admin",

  password:
    "$2a$10$GCxaV7.3hE5lTKIe5xGC3u.Nb8A0jbZvp8MuQpuXiuWVF4vJ7ucUC",

  subscriptionStatus: "active",

  subscriptionExpiry: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 365
  ).toISOString(),

  credits: 0,
};

/* =====================================================
   INITIALIZE USERS
   ===================================================== */

export async function initUsers(): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const users = localStorage.getItem(USERS_STORAGE_KEY);

  if (!users) {
    localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify([DEFAULT_ADMIN])
    );
  }
}

/* =====================================================
   GET ALL USERS
   ===================================================== */

export async function getUsers(): Promise<User[]> {
  if (typeof window === "undefined") {
    return [];
  }

  await initUsers();

  const users = localStorage.getItem(USERS_STORAGE_KEY);

  if (!users) {
    return [];
  }

  try {
    const parsedUsers = JSON.parse(users);

    if (!Array.isArray(parsedUsers)) {
      return [];
    }

    return parsedUsers as User[];
  } catch (error) {
    console.error("Failed to parse local users:", error);
    return [];
  }
}

/* =====================================================
   GET USER BY ID
   ===================================================== */

export async function getUserById(
  id: string
): Promise<User | null> {
  const users = await getUsers();

  return (
    users.find((user) => user.id === id) || null
  );
}

/* =====================================================
   GET USER BY EMAIL
   ===================================================== */

export async function getUserByEmail(
  email: string
): Promise<User | null> {
  const users = await getUsers();

  const normalizedEmail = email.trim().toLowerCase();

  return (
    users.find(
      (user) =>
        user.email.trim().toLowerCase() === normalizedEmail
    ) || null
  );
}

/* =====================================================
   CREATE USER
   ===================================================== */

export async function createUser(
  email: string,
  password: string,
  name: string,
  role: UserRole = "viewer"
): Promise<UserData> {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedName = name.trim();

  if (!normalizedEmail) {
    throw new Error("Email is required");
  }

  if (!password) {
    throw new Error("Password is required");
  }

  if (!normalizedName) {
    throw new Error("Name is required");
  }

  // Check whether user already exists
  const existingUser = await getUserByEmail(
    normalizedEmail
  );

  if (existingUser) {
    throw new Error("User already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const newUser: User = {
    id: uuidv4(),
    email: normalizedEmail,
    name: normalizedName,
    role,
    password: hashedPassword,

    subscriptionStatus: "trial",

    subscriptionExpiry: new Date(
      Date.now() + 1000 * 60 * 60 * 24 * 14
    ).toISOString(),

    credits: 0,
  };

  // Save user
  const users = await getUsers();

  users.push(newUser);

  if (typeof window !== "undefined") {
    localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify(users)
    );
  }

  // Never return password
  const { password: _password, ...userData } =
    newUser;

  return userData;
}

/* =====================================================
   UPDATE USER
   ===================================================== */

export async function updateUser(
  id: string,
  data: Partial<Omit<User, "id" | "password">>
): Promise<UserData> {
  if (!id) {
    throw new Error("User ID is required");
  }

  const users = await getUsers();

  const userIndex = users.findIndex(
    (user) => user.id === id
  );

  if (userIndex === -1) {
    throw new Error("User not found");
  }

  /*
   * Never allow id or password to be modified through
   * this function.
   */
  const currentUser = users[userIndex];

  const updatedUser: User = {
    ...currentUser,
    ...data,
    id: currentUser.id,
    password: currentUser.password,
  };

  users[userIndex] = updatedUser;

  if (typeof window !== "undefined") {
    localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify(users)
    );
  }

  // Never return password
  const { password: _password, ...userData } =
    updatedUser;

  return userData;
}

/* =====================================================
   DELETE USER
   ===================================================== */

export async function deleteUser(
  id: string
): Promise<void> {
  if (!id) {
    throw new Error("User ID is required");
  }

  const users = await getUsers();

  const userExists = users.some(
    (user) => user.id === id
  );

  if (!userExists) {
    throw new Error("User not found");
  }

  const updatedUsers = users.filter(
    (user) => user.id !== id
  );

  if (typeof window !== "undefined") {
    localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify(updatedUsers)
    );
  }
}

/* =====================================================
   VERIFY CREDENTIALS
   ===================================================== */

export async function verifyCredentials(
  email: string,
  password: string
): Promise<UserData | null> {
  const user = await getUserByEmail(email);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isValid) {
    return null;
  }

  // Never return password
  const { password: _password, ...userData } =
    user;

  return userData;
}

/* =====================================================
   CHANGE PASSWORD
   ===================================================== */

export async function changePassword(
  id: string,
  currentPassword: string,
  newPassword: string
): Promise<boolean> {
  if (!id) {
    return false;
  }

  if (!currentPassword || !newPassword) {
    return false;
  }

  const user = await getUserById(id);

  if (!user) {
    return false;
  }

  // Verify current password
  const isValid = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!isValid) {
    return false;
  }

  // Hash new password
  const hashedPassword = await bcrypt.hash(
    newPassword,
    10
  );

  const users = await getUsers();

  const userIndex = users.findIndex(
    (existingUser) => existingUser.id === id
  );

  if (userIndex === -1) {
    return false;
  }

  users[userIndex] = {
    ...users[userIndex],
    password: hashedPassword,
  };

  if (typeof window !== "undefined") {
    localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify(users)
    );
  }

  return true;
}