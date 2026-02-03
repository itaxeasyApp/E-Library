import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"
import { randomUUID } from "crypto"

const prisma = new PrismaClient()

async function main() {
  const ADMIN_EMAIL = "admin@itaxeasy.com"
  const ADMIN_PASSWORD = "Admin@123"

  // 🔍 Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: ADMIN_EMAIL },
  })

  if (existingAdmin) {
    console.log("✅ Admin already exists")
    return
  }

  // 🔐 Hash password
  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10)

  // 👑 Create admin user
  await prisma.user.create({
    data: {
      uid: randomUUID(),        // REQUIRED by schema
      email: ADMIN_EMAIL,
      password: hashedPassword,
      displayName: "Super Admin",
      role: "admin",            // must be string (as per schema)
      isVerified: true,
      isActive: true,
    },
  })

  console.log("✅ Admin seeded successfully")
  console.log("📧 Email:", ADMIN_EMAIL)
  console.log("🔑 Password:", ADMIN_PASSWORD)
}

main()
  .catch((err) => {
    console.error("❌ Seed error:", err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
