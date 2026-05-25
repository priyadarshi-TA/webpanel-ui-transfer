import { validations } from "@/lib/constants/validations";
import { z } from "zod";

const requiredField: z.ZodString = z
  .string()
  .trim()
  .min(1, {
    message: validations.required
  });

export const LoginSchema = z.object({
  email: requiredField.email({
    message: validations.invalidEmail
  }),
  password: requiredField,
});

export const SignupSchema = z
  .object({
    email: requiredField.email({
      message: validations.invalidEmail,
    }),
    full_name: requiredField,
    agree_to_terms: z.boolean().refine(val => val === true, {
      message: "You must accept the terms",
    }),
    password: requiredField
      .min(8, { message: validations.passwordMinLength })
      .regex(/[A-Z]/, { message: validations.passwordStrength })
      .regex(/[a-z]/, { message: validations.passwordStrength })
      .regex(/\d/, { message: validations.passwordStrength })
      .regex(/[!@#$%^&*]/, { message: validations.passwordStrength }),

    confirmPassword: requiredField.min(8, {
      message: validations.passwordMinLength,
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: validations.passwordMatch,
    path: ["confirmPassword"],
  });

export const ForgotPasswordSchema = z.object({
  email: requiredField.email({
    message: validations.invalidEmail
  }),
});

export const VerifyOtpSchema = z.object({
  otp: z.string().min(4, "OTP must be 4 digits"),
});

export type OtpForm = z.infer<typeof VerifyOtpSchema>;

export const ResetPasswordSchema = z
  .object({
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

 