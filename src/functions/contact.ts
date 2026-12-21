import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  organisation: z.string().trim().max(160).optional().default(""),
  enquiryType: z.string().trim().min(2, "Please select an enquiry type.").max(120),
  message: z.string().trim().min(10, "Please share a brief message (at least 10 characters).").max(4000),
});

export type ContactSubmissionInput = z.infer<typeof contactSchema>;

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const submittedAt = new Date().toISOString();
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (resendKey && toEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio Enquiry <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: data.email,
          subject: `[Portfolio Enquiry: ${data.enquiryType}] from ${data.name}`,
          text: [
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Organisation: ${data.organisation || "Not specified"}`,
            `Enquiry Type: ${data.enquiryType}`,
            `Submitted: ${submittedAt}`,
            "",
            data.message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        console.error("[Contact] Resend error:", res.status, body);
        throw new Error("Unable to send your message right now. Please try again or connect via LinkedIn.");
      }

      return {
        ok: true,
        deliveredVia: "email" as const,
        submittedAt,
      };
    }

    console.info("[Contact] Portfolio enquiry received:", {
      name: data.name,
      email: data.email,
      organisation: data.organisation,
      enquiryType: data.enquiryType,
      submittedAt,
    });

    return {
      ok: true,
      deliveredVia: "logged" as const,
      submittedAt,
    };
  });
