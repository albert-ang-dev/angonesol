/**
 * POST /api/inquiry
 * Receives the "Start a Conversation" form from the home page.
 *
 * TODO: deliver inquiries somewhere you'll see them. Right now they are only
 * validated and logged to the server console. Typical options:
 *   - an email service (Resend, Postmark, SendGrid)
 *   - a form backend (Formspree, Basin)
 *   - a CRM / database insert
 */
const ROLES = ['website', 'business', 'founder'] as const
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)

  const name = String(body?.name ?? '').trim().slice(0, 200)
  const email = String(body?.email ?? '').trim().slice(0, 320)
  const role = String(body?.role ?? '')
  const message = String(body?.message ?? '').trim().slice(0, 5000)
  const honeypot = String(body?.website ?? '')

  // Bots fill the hidden field: pretend success so they don't retry.
  if (honeypot) return { ok: true }

  if (!name || !EMAIL.test(email) || !ROLES.includes(role as (typeof ROLES)[number]) || message.length < 10) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid inquiry' })
  }

  const inquiry = { name, email, role, message, receivedAt: new Date().toISOString() }
  console.log('[inquiry]', inquiry)

  return { ok: true }
})
