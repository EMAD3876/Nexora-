"use server"

import { z } from "zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z.string().email("Invalid email address"),
  company: z.string().max(100).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
  token: z.string().min(1, "reCAPTCHA token is required"),
});

// Using a fallback strategy if env vars are missing so the prototype works
const redis = (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) 
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

const ratelimit = redis ? new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, "1 h"),
  analytics: true,
}) : null;

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function submitContact(formData: Record<string, any>) {
  try {
    // 1. Zod Validation
    const parsed = contactSchema.safeParse(formData);
    
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const { name, email, company, message, token } = parsed.data;

    // 2. Ratelimiting (if configured)
    if (ratelimit) {
      const ip = "127.0.0.1"; // In a real setup, get IP from headers
      const { success } = await ratelimit.limit(`contact_${ip}`);
      if (!success) {
        return { success: false, error: "Too many requests. Please try again later." };
      }
    }

    // 3. reCAPTCHA Verification (if configured)
    if (process.env.RECAPTCHA_SECRET_KEY) {
      const recaptchaRes = await fetch(`https://www.google.com/recaptcha/api/siteverify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
      });
      const recaptchaData = await recaptchaRes.json();
      if (!recaptchaData.success || recaptchaData.score < 0.5) {
        return { success: false, error: "reCAPTCHA verification failed." };
      }
    }

    // 4. Send Email (if configured)
    if (resend) {
      await resend.emails.send({
        from: "Contact Form <onboarding@resend.dev>",
        to: process.env.CONTACT_EMAIL || "hello@nexora.example",
        subject: `New Contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nMessage: ${message}`,
      });
    } else {
      console.log("Mock Email Sent:", { name, email, company, message });
    }

    // 5. Database Save (Mock)
    if (process.env.DATABASE_URL) {
      // Logic for DB saving (e.g. Prisma or Drizzle) would go here
      console.log("Mock DB Save with URL:", process.env.DATABASE_URL);
    } else {
      console.log("Mock DB Save: Data stored locally in logs.");
    }

    return { success: true, message: "Your message has been sent successfully." };

  } catch (error) {
    console.error("Submission Error:", error);
    return { success: false, error: "An internal error occurred." };
  }
}
