import { describe, expect, it } from "vitest";
import { ViewingRateLimiter } from "./rate-limit.js";

describe("viewing request rate limit", () => {
  it("limits successful submissions per contact and allows other contacts", () => {
    const limiter = new ViewingRateLimiter(2, 60_000);

    expect(limiter.check("local:one@example.com", 0).allowed).toBe(true);
    limiter.record("local:one@example.com", 0);
    limiter.record("local:one@example.com", 1_000);

    expect(limiter.check("local:one@example.com", 2_000)).toEqual({
      allowed: false,
      retryAfterSeconds: 58,
    });
    expect(limiter.check("local:two@example.com", 2_000).allowed).toBe(true);
  });

  it("expires old submissions and does not record requests on check", () => {
    const limiter = new ViewingRateLimiter(1, 60_000);

    expect(limiter.check("local:one@example.com", 0).allowed).toBe(true);
    expect(limiter.check("local:one@example.com", 0).allowed).toBe(true);
    limiter.record("local:one@example.com", 0);

    expect(limiter.check("local:one@example.com", 60_000)).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });
  });
});
