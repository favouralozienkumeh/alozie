import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  organisation: z.string().trim().max(160).optional().default(""),
  enquiryType: z.string().trim().min(2, "Please select an enquiry type.").max(120),
  message: z.string().trim().min(10, "Please share a brief message (at least 10 characters).").max(4000),
});

export type ContactSubmissionInput = z.infer<typeof contactSchema>;

async function resolveRecipientEmail(): Promise<string | undefined> {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const client = createClient(supabaseUrl, supabaseKey);
      const { data } = await client
        .from("site_content")
        .select("data")
        .eq("key", "portfolio")
        .maybeSingle();

      const adminEmail = (data?.data as { contact?: { email?: string } } | null)?.contact?.email?.trim();
      if (adminEmail) return adminEmail;
    } catch (err) {
      console.warn("[Contact] Could not read recipient email from Supabase site_content:", err);
    }
  }

  return process.env.CONTACT_TO_EMAIL?.trim() || undefined;
}

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const submittedAt = new Date().toISOString();
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = await resolveRecipientEmail();

    if (resendKey && toEmail) {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Enquiry <onboarding@resend.dev>",
        to: [toEmail],
        replyTo: data.email,
        subject: `[Portfolio Enquiry: ${data.enquiryType}] from ${data.name}`,
        text: [
          `New portfolio enquiry received via your website:`,
          "",
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Organisation: ${data.organisation || "Not specified"}`,
          `Enquiry Type: ${data.enquiryType}`,
          `Submitted: ${submittedAt}`,
          "",
          "Message:",
          data.message,
          "",
          "---",
          "Hit Reply to respond directly to " + data.email,
        ].join("\n"),
      });

      if (error) {
        console.error("[Contact] Resend error:", error);
        throw new Error("Unable to send your message right now. Please try again or connect via LinkedIn.");
      }

      return {
        ok: true,
        deliveredVia: "email" as const,
        submittedAt,
      };
    }

    console.info("[Contact] Portfolio enquiry received (Resend not yet configured):", {
      name: data.name,
      email: data.email,
      organisation: data.organisation,
      enquiryType: data.enquiryType,
      hasResendKey: Boolean(resendKey),
      hasRecipientEmail: Boolean(toEmail),
      submittedAt,
    });

    return {
      ok: true,
      deliveredVia: "logged" as const,
      submittedAt,
    };
  });
