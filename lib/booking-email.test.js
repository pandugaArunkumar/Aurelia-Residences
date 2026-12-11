import { describe, expect, it } from "vitest";
import { createViewingEmailUrl } from "./booking-email.js";

describe("viewing email draft", () => {
  it("includes the booking details in an encoded mailto URL", () => {
    const url = new URL(createViewingEmailUrl({
      name: "Asha & Co",
      email: "asha+visit@example.com",
      phone: "+1 555 0100",
      preferredDate: "2026-12-15",
      message: "Quiet apartment?\nPlease call.",
    }, "viewings@example.com"));

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("viewings@example.com");
    expect(url.search).toContain("%20");
    expect(url.search).not.toContain("+");
    expect(url.searchParams.get("subject")).toBe("Private viewing request from Asha & Co");
    expect(url.searchParams.get("body")).toContain("Email: asha+visit@example.com");
    expect(url.searchParams.get("body")).toMatch(/Message: Quiet apartment\?\r?\nPlease call\./);
  });

  it("uses fallback text for optional booking details", () => {
    const url = new URL(createViewingEmailUrl({
      name: "Asha Shah",
      email: "asha@example.com",
      phone: "123456789",
      preferredDate: "",
      message: "  ",
    }, "viewings@example.com"));
    const body = url.searchParams.get("body");

    expect(body).toContain("Preferred date: Flexible");
    expect(body).toContain("Message: No additional message.");
  });
});
