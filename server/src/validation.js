import { z } from "zod";

const optionalDate = z.preprocess(
  (value) => value === "" || value === undefined ? undefined : value,
  z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Preferred date must use YYYY-MM-DD format.")
    .refine((value) => {
      const date = new Date(`${value}T00:00:00.000Z`);
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    }, "Preferred date is invalid.")
    .optional(),
);

export const viewingRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(25).regex(/^[+\d()\s.-]+$/, "Enter a valid phone number."),
  preferredDate: optionalDate,
  message: z.string().trim().max(1000).optional().default(""),
});

