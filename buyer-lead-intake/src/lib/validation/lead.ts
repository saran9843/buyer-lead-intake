// lib/validation/lead.ts
import { z } from "zod";

export const LeadCreateSchema = z.object({
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  source: z.string().optional(),
  budget: z.number().int().nonnegative().optional(),
  status: z.enum(["new", "contacted", "qualified", "lost", "won"]).optional(),
  notes: z.string().optional(),
});

export const LeadUpdateSchema = LeadCreateSchema.partial().extend({
  id: z.string().cuid(),
});
