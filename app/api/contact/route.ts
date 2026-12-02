import { NextResponse } from "next/server"
import z from "zod"

// Errors carry a stable `code` (INVALID_REQUEST, VALIDATION_FAILED) that the
// contact form maps to translated text; `message` is English, for debugging.
//
// Same rules as the form, checked again on the server because
// anyone can send a request to this route without using the form.
const bodySchema = z.object({
  name: z.string().trim().min(3),
  email: z.email(),
  subject: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10).max(1000),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { code: "INVALID_REQUEST", message: "Invalid request" },
      { status: 400 },
    )
  }

  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "VALIDATION_FAILED",
        message: "Please check the form fields and try again",
      },
      { status: 400 },
    )
  }

  // This is a practice project, so the message isn't saved or emailed.
  // To make it real: save parsed.data to a database, or send it to the
  // shop's inbox with an email provider.

  return NextResponse.json({ message: "Message received" })
}
