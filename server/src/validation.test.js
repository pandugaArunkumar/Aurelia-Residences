import { describe, expect, it } from "vitest";
import { viewingRequestSchema } from "./validation.js";

describe("viewing request validation", () => {
  it("accepts a valid request and normalizes optional blank fields", () => {
    const result = viewingRequestSchema.safeParse({
      name: "arsha",
      email: "arunky9010@gmail.com",
      phone: "9010758778",
      preferredDate: "2026-12-12",
      message: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("arsha");
      expect(result.data.preferredDate).toBe("2026-12-12");
    }

    const blankDate = viewingRequestSchema.safeParse({
      name: "Ananya",
      email: "ananya@example.com",
      phone: "+91 98765 43210",
      preferredDate: "",
      message: "",
    });
    expect(blankDate.success).toBe(true);
    if (blankDate.success) {
      expect(blankDate.data.preferredDate).toBeUndefined();
    }
  });

  it("rejects malformed email addresses, invalid phone characters, and impossible dates", () => {
    const result = viewingRequestSchema.safeParse({
      name: "Ananya",
      email: "not-an-email",
      phone: "call-me-now",
      preferredDate: "2026-02-31",
    });

    expect(result.success).toBe(false);
  });

  it("rejects missing required contact fields", () => {
    const result = viewingRequestSchema.safeParse({ name: "Ananya" });
    expect(result.success).toBe(false);
  });
});
