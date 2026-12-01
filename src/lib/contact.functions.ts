import { createServerFn } from "@tanstack/react-start";

import { contactInquiryInputSchema } from "@/lib/contact-schema";

export const submitContactInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactInquiryInputSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_inquiries").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      message: data.message,
    });

    if (error) {
      console.error("[ContactForm] Inquiry could not be saved", { code: error.code });
      return {
        ok: false as const,
        message: "We couldn't submit your inquiry just now. Please try again or call Dr. Thomas.",
      };
    }

    return { ok: true as const };
  });