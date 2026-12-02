import { Resend } from 'resend'

interface ContactBody {
  name?: unknown
  email?: unknown
  company?: unknown
  message?: unknown
  // Honeypot: hidden field real users never fill in. Bots usually do.
  website?: unknown
  // Timestamp (ms) set when the form was rendered, used to reject instant submissions.
  startedAt?: unknown
}

const LIMITS = {
  name: 100,
  email: 254,
  company: 150,
  message: 5000,
} as const

const MIN_FILL_TIME_MS = 3000

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const asTrimmedString = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

// Strip CR/LF so user input can't break out of single-line fields like the subject.
const singleLine = (value: string) => value.replace(/[\r\n]+/g, ' ')

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = (await readBody<ContactBody>(event)) ?? {}

  // Bot checks: pretend success so bots don't learn they were filtered.
  if (asTrimmedString(body.website)) {
    return { success: true }
  }
  const startedAt = typeof body.startedAt === 'number' ? body.startedAt : undefined
  if (startedAt && Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return { success: true }
  }

  const name = singleLine(asTrimmedString(body.name))
  const email = singleLine(asTrimmedString(body.email))
  const company = singleLine(asTrimmedString(body.company))
  const message = asTrimmedString(body.message)

  if (!name || !email || !message) {
    throw createError({ statusCode: 400, statusMessage: 'Name, email, and message are required.' })
  }

  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    company.length > LIMITS.company ||
    message.length > LIMITS.message
  ) {
    throw createError({ statusCode: 400, statusMessage: 'One or more fields are too long.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email address.' })
  }

  if (!config.resendApiKey) {
    // In development without a key, just log and return success
    console.info('[contact] No RESEND_API_KEY set — logging message instead:')
    console.info({ name, email, company, message })
    return { success: true }
  }

  const resend = new Resend(config.resendApiKey)
  const toEmail = config.contactToEmail || 'hello@powerlinelabs.com'

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    company: escapeHtml(company),
    message: escapeHtml(message),
  }

  const { error } = await resend.emails.send({
    from: 'Powerline Labs Contact <noreply@powerlinelabs.com>',
    to: toEmail,
    replyTo: email,
    subject: `New enquiry from ${name}${company ? ` (${company})` : ''}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(company ? [`Company: ${company}`] : []),
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${safe.name}</p>
      <p><strong>Email:</strong> ${safe.email}</p>
      ${safe.company ? `<p><strong>Company:</strong> ${safe.company}</p>` : ''}
      <hr>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${safe.message}</p>
    `,
  })

  if (error) {
    console.error('[contact] Resend error:', error)
    throw createError({ statusCode: 500, statusMessage: 'Failed to send message. Please try again.' })
  }

  return { success: true }
})
