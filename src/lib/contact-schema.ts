import { z } from "zod";

export const contactInquiryInputSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  phone: z.string().trim().max(40, "Mobile phone number is too long.").optional(),
  message: z.string().trim().min(1, "Please include a message.").max(4000, "Message is too long."),
  website: z.string().trim().max(200).optional(),
});

export type ContactInquiryInput = z.infer<typeof contactInquiryInputSchema>;