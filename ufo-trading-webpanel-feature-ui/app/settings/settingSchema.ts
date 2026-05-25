import { validations } from "@/lib/constants/validations";
import { z } from "zod";

const requiredField: z.ZodString = z
  .string()
  .trim()
  .min(1, {
    message: validations.required
  });

export const ChangePasswordSchema = z
  .object({
    oldPassword: requiredField
      .min(8, { message: validations.passwordMinLength })
      .regex(/[A-Z]/, { message: validations.passwordStrength })
      .regex(/[a-z]/, { message: validations.passwordStrength })
      .regex(/\d/, { message: validations.passwordStrength })
      .regex(/[!@#$%^&*]/, { message: validations.passwordStrength }),

      newPassword: requiredField
      .min(8, { message: validations.passwordMinLength })
      .regex(/[A-Z]/, { message: validations.passwordStrength })
      .regex(/[a-z]/, { message: validations.passwordStrength })
      .regex(/\d/, { message: validations.passwordStrength })
      .regex(/[!@#$%^&*]/, { message: validations.passwordStrength }),

    confirmPassword: requiredField.min(8, {
      message: validations.passwordMinLength,
    }),
  })
  .refine((data) => data.confirmPassword === data.newPassword, {
    message: validations.passwordMatch,
    path: ["confirmPassword"],
  });