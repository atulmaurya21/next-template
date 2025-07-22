import { z } from "zod";

const nameField = z.string().min(1, 'Name is required').max(50, 'Max 50 characters');
const shortCodeField = z.string().min(1, 'Short Code is required').max(10, 'Max 10 characters');
const descriptionField = z.string().max(500, 'Max 500 characters').optional();

const baseSchema = z.object({
  name: nameField,
  shortCode: shortCodeField,
  description: descriptionField,
  status: z.string(),
});

export const tenantSchema = baseSchema.extend({
  validFrom: z.string().optional(),
  validTo: z.string().optional(),
});
export type TenantForm = z.infer<typeof tenantSchema>;

export const languageSchema = baseSchema.extend({
  unicodeName: z.string().optional(),
  isDefault: z.string(),
});
export type LanguageForm = z.infer<typeof languageSchema>;
