import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, company, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Nombre, email y mensaje son campos requeridos" }, { status: 400 })
    }

    // Create email content
    const emailContent = `
      Nueva consulta desde el sitio web de Argatec
      
      Nombre: ${name}
      Email: ${email}
      Teléfono: ${phone || "No proporcionado"}
      Empresa: ${company || "No proporcionada"}
      
      Mensaje:
      ${message}
      
      ---
      Este mensaje fue enviado desde el formulario de contacto del sitio web de Argatec.
    `

    // For now, we'll use a simple email service approach
    // In production, you would integrate with services like:
    // - SendGrid
    // - Nodemailer with SMTP
    // - AWS SES
    // - Resend

    // Since this is a Next.js app in v0, we'll simulate the email sending
    // and provide instructions for the user to implement their preferred service

    console.log("Email would be sent to: gestion@argatec.cr")
    console.log("Email content:", emailContent)

    // Simulate successful email sending
    // In production, replace this with actual email service integration
    const emailSent = await simulateEmailSending({
      to: "gestion@argatec.cr",
      subject: `Nueva consulta de ${name}`,
      content: emailContent,
      from: email,
    })

    if (emailSent) {
      return NextResponse.json({ message: "Consulta enviada exitosamente" }, { status: 200 })
    } else {
      throw new Error("Failed to send email")
    }
  } catch (error) {
    console.error("Error sending contact form:", error)
    return NextResponse.json({ error: "Error interno del servidor. Por favor, inténtalo de nuevo." }, { status: 500 })
  }
}

// Simulate email sending - replace with actual email service
async function simulateEmailSending(emailData: {
  to: string
  subject: string
  content: string
  from: string
}) {
  // This is a placeholder function
  // Replace with your preferred email service integration:

  /*
  // Example with SendGrid:
  const sgMail = require('@sendgrid/mail')
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
  
  const msg = {
    to: emailData.to,
    from: 'noreply@argatec.cr', // Use your verified sender
    subject: emailData.subject,
    text: emailData.content,
    html: emailData.content.replace(/\n/g, '<br>'),
  }
  
  return await sgMail.send(msg)
  */

  /*
  // Example with Nodemailer:
  const nodemailer = require('nodemailer')
  
  const transporter = nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
  
  return await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: emailData.to,
    subject: emailData.subject,
    text: emailData.content,
    html: emailData.content.replace(/\n/g, '<br>'),
  })
  */

  // For now, just return true to simulate success
  return new Promise((resolve) => setTimeout(() => resolve(true), 1000))
}
