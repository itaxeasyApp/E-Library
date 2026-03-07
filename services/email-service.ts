
import nodemailer, { SendMailOptions, Transporter } from "nodemailer"

export default class EmailService {
  static transporter: Transporter | null = null

  static async initialize() {
    if (EmailService.transporter) return

    const user = process.env.NODEMAILER_SMTP_EMAIL
    const pass = process.env.NODEMAILER_SMTP_PASS
    const host = process.env.NODEMAILER_SMTP_HOST
    const port = Number(process.env.NODEMAILER_SMTP_PORT)

    if (!user || !pass || !host || !port) {
      throw new Error("Missing SMTP credentials in environment variables")
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // 🔥 FIXED
      auth: {
        user,
        pass,
      },
    })

    await transporter.verify() // will throw real error

    console.log("✅ SMTP transporter verified")

    EmailService.transporter = transporter
  }

  static async sendContactForm({
    name,
    email,
    phone,
    subject,
    category,
    message,
  }: {
    name: string
    email: string
    phone: string
    subject: string
    category: string
    message: string
  }) {
    try {
      await EmailService.initialize()

      const emailContent = `
A new contact form submission:

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Category: ${category || "Not selected"}
Subject: ${subject}

Message:
${message}
      `

      const mailOptions: SendMailOptions = {
        from: `"iTax Easy Website" <${process.env.NODEMAILER_SMTP_EMAIL}>`, // 🔥 FIXED
        to: "itaxeasy19@gmail.com",
        subject: `Contact Form: ${subject}`,
        text: emailContent,
        replyTo: email,
      }

      const result = await EmailService.transporter!.sendMail(mailOptions)

      return {
        success: true,
        message: "Email sent successfully",
        result,
      }
    } catch (error: any) {
      console.error("🔥 REAL EMAIL ERROR:", error) // 🔥 WILL SHOW REAL ERROR
      return {
        success: false,
        message: error?.message || "Email sending failed",
      }
    }
  }
}