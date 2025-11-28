import { z } from "zod"

export const registerSchema = z.object({
  name: z.string().min(1, "Name is required").max(255, "Name must be less than 255 characters"),
  email: z.string().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  initial_balance: z.number().min(0, "Initial balance must be non-negative"),
  avg_monthly_income: z.number().min(0, "Average monthly income must be non-negative"),
  income_frequency: z.enum(["daily", "weekly", "biweekly", "monthly", "variable"]).default("monthly"),
  currency: z.string().length(3, "Currency must be a 3-letter code").default("USD"),
})

export type RegisterRequest = z.infer<typeof registerSchema>
