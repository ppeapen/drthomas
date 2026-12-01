import { describe, expect, it } from "vitest";

import { contactInquiryInputSchema } from "@/lib/contact-schema";

const validInquiry = {
  name: "Dairy farm visitor",
  email: "visitor@example.com",
  message: "I would like to discuss buffalo milking management.",
};

describe("contact inquiry requirements", () => {
  it("requires a name", () => {
    expect(contactInquiryInputSchema.safeParse({ ...validInquiry, name: "" }).success).toBe(false);
  });

  it("requires a valid email address", () => {
    expect(contactInquiryInputSchema.safeParse({ ...validInquiry, email: "not-an-email" }).success).toBe(false);
  });

  it("requires a message", () => {
    expect(contactInquiryInputSchema.safeParse({ ...validInquiry, message: "" }).success).toBe(false);
  });

  it("allows the mobile phone number to be omitted", () => {
    expect(contactInquiryInputSchema.safeParse(validInquiry).success).toBe(true);
  });
});