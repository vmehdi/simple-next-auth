import { z } from 'zod';

export const phoneNumberSchema = z
  .string()
  .min(1, 'Phone number is required')
  .transform((val) => {
    // Convert Persian numbers to English numbers
    return val.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString());
  })
  .refine((val) => /^09\d{9}$/.test(val), {
    message: 'Phone number must be 11 digits starting with "09"'
  });

export const authFormSchema = z.object({
  phoneNumber: phoneNumberSchema,
});

export type AuthFormSchema = z.infer<typeof authFormSchema>;
