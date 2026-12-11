export class ViewingRateLimiter {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.submissions = new Map();
  }

  check(key, now) {
    const recent = this.recentSubmissions(key, now);
    const oldest = recent[0];
    if (recent.length < this.maxRequests || oldest === undefined) {
      return { allowed: true, retryAfterSeconds: 0 };
    }

    return {
      allowed: false,
      retryAfterSeconds: Math.max(0, Math.ceil((oldest + this.windowMs - now) / 1000)),
    };
  }

  record(key, now) {
    const recent = this.recentSubmissions(key, now);
    recent.push(now);
    this.submissions.set(key, recent);
  }

  recentSubmissions(key, now) {
    const recent = (this.submissions.get(key) ?? [])
      .filter((timestamp) => now - timestamp < this.windowMs);
    this.submissions.set(key, recent);
    return recent;
  }
}
