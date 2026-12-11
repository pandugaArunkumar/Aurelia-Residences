import { cors } from "@elysiajs/cors";
import { Elysia } from "elysia";
import nodemailer from "nodemailer";
import { ViewingRateLimiter } from "./rate-limit.js";
import { viewingRequestSchema } from "./validation.js";

const port = Number(process.env.PORT ?? 3001);
const allowedOrigins = (process.env.FRONTEND_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOriginSet = new Set(allowedOrigins);
const bookingToEmail = process.env.BOOKING_TO_EMAIL ?? "akyadav901075508@gmail.com";

const transporter = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_APP_PASSWORD
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_APP_PASSWORD,
      },
    })
  : null;

const windowMs = 15 * 60 * 1000;
const maxRequests = 5;
const viewingRateLimiter = new ViewingRateLimiter(maxRequests, windowMs);

function isAllowedOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  if (allowedOriginSet.has(origin)) return true;

  if (!URL.canParse(origin)) return false;
  const originUrl = new URL(origin);
  const requestUrl = new URL(request.url);
  return originUrl.hostname === requestUrl.hostname
    && originUrl.protocol === requestUrl.protocol
    && originUrl.port === "3000";
}

function getClientAddress(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    ?? request.headers.get("x-real-ip")
    ?? "local";
}

function getRateLimitKey(request, email) {
  const key = `${getClientAddress(request)}:${email.toLowerCase()}`;
  return key;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

const app = new Elysia()
  .use(cors({ origin: isAllowedOrigin }))
  .get("/", () => Response.redirect(new URL("/", allowedOrigins[0] ?? "http://localhost:3000"), 302))
  .get("/health", () => ({
    status: "ok",
    emailConfigured: Boolean(transporter),
  }))
  .post("/api/viewings", async ({ body, request, set }) => {
    const parsed = viewingRequestSchema.safeParse(body);
    if (!parsed.success) {
      set.status = 400;
      return {
        message: "Please correct the marked fields and try again.",
        errors: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      };
    }

    if (!transporter) {
      console.error("Viewing request email is unavailable: SMTP is not configured.");
      set.status = 503;
      return { message: "Our booking service is temporarily unavailable. Please try again later." };
    }

    const viewing = parsed.data;
    const now = Date.now();
    const rateLimitKey = getRateLimitKey(request, viewing.email);
    const rateLimit = viewingRateLimiter.check(rateLimitKey, now);
    if (!rateLimit.allowed) {
      set.status = 429;
      set.headers["Retry-After"] = String(rateLimit.retryAfterSeconds);
      return {
        message: `Too many viewing requests. Please try again in ${Math.ceil(rateLimit.retryAfterSeconds / 60)} minute(s).`,
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      };
    }

    const safeName = escapeHtml(viewing.name);
    const safeEmail = escapeHtml(viewing.email);
    const safePhone = escapeHtml(viewing.phone);
    const safeDate = escapeHtml(viewing.preferredDate || "Flexible");
    const safeMessage = escapeHtml(viewing.message || "No additional message.").replace(/\n/g, "<br>");
    const fromName = process.env.MAIL_FROM_NAME ?? "Aurelia Residences";

    try {
      await transporter.sendMail({
        from: `"${fromName.replace(/["\r\n]/g, "")}" <${process.env.SMTP_USER}>`,
        to: bookingToEmail,
        replyTo: viewing.email,
        subject: `Private viewing request — ${viewing.name}`,
        text: [
          "A new private viewing request has been received.",
          `Name: ${viewing.name}`,
          `Email: ${viewing.email}`,
          `Phone: ${viewing.phone}`,
          `Preferred date: ${viewing.preferredDate || "Flexible"}`,
          `Message: ${viewing.message || "No additional message."}`,
        ].join("\n"),
        html: `<h2>New private viewing request</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Phone:</strong> ${safePhone}</p><p><strong>Preferred date:</strong> ${safeDate}</p><p><strong>Message:</strong><br>${safeMessage}</p>`,
      });
    } catch (error) {
      console.error("Could not send viewing request email:", error);
      set.status = 502;
      return { message: "We couldn't send your request. Please try again shortly." };
    }

    viewingRateLimiter.record(rateLimitKey, Date.now());
    return { message: "Your viewing request has been sent." };
  })
  .listen({ port, hostname: "0.0.0.0" });

console.log(`Aurelia booking API listening on http://localhost:${app.server?.port}`);
