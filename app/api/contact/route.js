import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { connectDB } from '@/lib/mongodb'
import Lead from '@/models/Lead'
import { getClientIp, isRateLimited } from '@/lib/rateLimit'

export const runtime = 'nodejs'
export const maxDuration = 30

const LIMITS = { name: 100, email: 200, phone: 40, address: 300, service: 100, message: 5000 }

const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

async function sendLeadEmail(lead) {
  const { EMAIL_USER, EMAIL_PASS, LEAD_NOTIFY_EMAIL } = process.env
  if (!EMAIL_USER || !EMAIL_PASS) throw new Error('EMAIL_USER or EMAIL_PASS is not set')

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  })

  const rows = [
    ['Name', lead.name],
    ['Phone', lead.phone],
    ['Email', lead.email || 'Not given'],
    ['Address', lead.address || 'Not given'],
    ['Service', lead.service || 'Not selected'],
    ['Message', lead.message],
  ]

  await transporter.sendMail({
    from: { name: 'Springfield MO Plumber Website', address: EMAIL_USER },
    to: LEAD_NOTIFY_EMAIL || EMAIL_USER,
    ...(lead.email ? { replyTo: lead.email } : {}),
    subject: `New lead: ${lead.name} - ${lead.service || 'Plumbing inquiry'}`.replace(/[\r\n]+/g, ' '),
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<h2>New website lead</h2>${rows
      .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value).replace(/\n/g, '<br>')}</p>`)
      .join('')}`,
  })
}

async function saveLead(lead, ipAddress) {
  await connectDB()
  await Lead.create({ ...lead, ipAddress })
}

export async function POST(request) {
  const ip = getClientIp(request)
  if (isRateLimited(`contact:${ip}`, { max: 5, windowMs: 10 * 60 * 1000 })) {
    return NextResponse.json({ message: 'Too many requests. Please call us at (417) 373-4862.' }, { status: 429 })
  }

  let body
  try {
    body = await request.json()
  } catch {
    body = null
  }
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 })
  }

  // Hidden field that people never see. Bots fill it in; pretend it worked.
  if (body.website) {
    return NextResponse.json({ success: true, message: 'Message received.' }, { status: 201 })
  }

  const lead = Object.fromEntries(Object.entries(LIMITS).map(([key, max]) => [key, clean(body[key], max)]))
  lead.email = lead.email.toLowerCase()

  let error = ''
  if (!lead.name) error = 'Name is required'
  else if (!lead.phone) error = 'Phone is required'
  else if (!lead.message) error = 'Message is required'
  else if (lead.email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(lead.email)) error = 'Please enter a valid email address, or leave it blank'
  if (error) return NextResponse.json({ message: error }, { status: 400 })

  // Wait for both: Vercel can stop the function as soon as the response is sent.
  // One failing must not lose the lead if the other worked.
  const [email, saved] = await Promise.allSettled([sendLeadEmail(lead), saveLead(lead, ip)])
  if (email.status === 'rejected') console.error('/api/contact email failed:', email.reason?.message)
  if (saved.status === 'rejected') console.error('/api/contact database save failed:', saved.reason?.message)

  if (email.status === 'rejected' && saved.status === 'rejected') {
    return NextResponse.json({ message: 'We could not send your message. Please call us at (417) 373-4862.' }, { status: 500 })
  }
  return NextResponse.json({ success: true, message: 'Message received. We will contact you shortly.' }, { status: 201 })
}
