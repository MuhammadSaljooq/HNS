import { NextResponse } from "next/server";
import { z } from "zod";

/** Consultation request from /consultation. */
const ConsultationSchema = z.object({
  name: z.string().trim().min(1, "Enter your full name").max(120),
  business: z.string().trim().min(1, "Enter your business name").max(160),
  email: z.string().trim().email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Enter a valid phone number"),
  industry: z.string().min(1, "Choose an industry").max(80),
  needs: z.string().trim().min(10, "Tell us a little more").max(500),
});

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = ConsultationSchema.safeParse(data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  // TODO: wire a real email/CRM provider here (e.g. Resend or Postmark).
  // For now we just log and acknowledge.
  console.log("[consultation] new request:", parsed.data);

  return NextResponse.json({ ok: true }, { status: 200 });
}
