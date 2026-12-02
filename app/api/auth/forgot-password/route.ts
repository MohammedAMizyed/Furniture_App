import { NextResponse } from "next/server"
import z from "zod"

const bodySchema = z.object({
  email: z.email(),
})

// Same message whether the email exists or not, so the endpoint
// can't be used to find out which emails have accounts.
const GENERIC_MESSAGE =
  "If an account exists for this email, a reset link has been sent."

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 })
  }

  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please enter a valid email address" },
      { status: 400 },
    )
  }

  // DummyJSON has no password reset endpoint, so no email is sent yet.
  // To make this real: create a short-lived reset token for the user,
  // store it, and email a link to /auth/reset-password?token=... using
  // an email provider.

  return NextResponse.json({ message: GENERIC_MESSAGE })
}
