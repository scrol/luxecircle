import { NextResponse } from "next/server"
import { z } from "zod"
import nodemailer from "nodemailer"
import { prisma } from "@/lib/db"
import { BRAND } from "@/lib/luxecircle-data"
import { clientKey, rateLimit } from "@/lib/server/rate-limit"

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(40),
  interest: z.string().trim().min(2).max(80),
  message: z.string().trim().max(2000).optional().nullable(),
  company_website: z.string().optional().nullable(),
})

async function notifyInbox(lead: z.infer<typeof schema>) {
  const host = process.env.SMTP_HOST
  const inbox = process.env.LEADS_INBOX || process.env.NEXT_PUBLIC_BRAND_EMAIL || BRAND.email
  if (!host || !process.env.SMTP_USER || !process.env.SMTP_PASS) return

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })

  await transporter.sendMail({
    from: `"LuxeCircle" <${process.env.SMTP_USER}>`,
    to: inbox,
    subject: `New enquiry · ${lead.interest} · ${lead.name}`,
    text: [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone}`,
      `Interest: ${lead.interest}`,
      `Message: ${lead.message || "—"}`,
    ].join("\n"),
  })
}

export async function POST(req: Request) {
  const limited = rateLimit(`contact:${clientKey(req)}`, 8, 10 * 60 * 1000)
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many enquiries. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String("retryAfter" in limited ? limited.retryAfter : 60) } },
    )
  }

  try {
    const lead = schema.parse(await req.json())

    if (lead.company_website) {
      return NextResponse.json({ ok: true })
    }

    let stored = false
    try {
      await prisma.lead.create({
        data: {
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          interest: lead.interest,
          message: lead.message || null,
          source: "website",
        },
      })
      stored = true
    } catch (dbErr) {
      console.error("Lead DB write failed", dbErr)
    }

    try {
      await notifyInbox(lead)
    } catch (mailErr) {
      console.error("Lead mail failed", mailErr)
    }

    return NextResponse.json({
      ok: true,
      stored,
      whatsapp: process.env.NEXT_PUBLIC_BRAND_WHATSAPP || BRAND.whatsapp,
    })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Please check the form fields." }, { status: 400 })
    }
    console.error(err)
    return NextResponse.json({ error: "Unable to submit enquiry" }, { status: 500 })
  }
}
