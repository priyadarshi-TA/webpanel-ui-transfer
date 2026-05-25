"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation";
import React, { useState } from 'react'
import { Loader2Icon, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useForgotPasswordMutation } from "@/rtk/endpoints/authApis";
import { forgotForm } from "@/interface/authInterface";
import { useForm } from "react-hook-form";
import { ForgotPasswordSchema } from "../authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

const ResetPassword = () => {
  const router = useRouter();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<forgotForm>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: forgotForm) => {
    try {
      const obj = {
        email: data.email
      }
      const response = await forgotPassword(obj).unwrap();
      
      toast.success("Otp sent successfully");
      router.push(`/auth/otp-verification?forget_token=${response.verification_token}&email=${data.email}`);
    } catch (error: unknown) {
      const errData = error as { data?: { detail?:  string } };
      toast.error(errData?.data?.detail || "Something went wrong");
    }
  };

  return (
      <div className="space-y-6 md:space-y-8 bg-b-surface2 rounded-4xl p-8 sm:p-16 border-s-subtle border-2 shadow-depth-card">
        <Button
          variant={"circle"}
          onClick={() => router.back()}
          className="absolute right-4 top-4 p-2  transition"
        >
          <X className="w-5 h-5 text-t-primary" />
        </Button>
        <h1 className="text-h5 sm:text-h4 font-normal text-t-primary text-center mb-8 sm:mb-12">Reset password</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <div className="relative">
                <Label htmlFor="email" innerLabel>Email</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="Email"
                  innerLabel
                  aria-invalid={!!errors.email}
                  {...register('email')}
                />
              </div>
              {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
            </div>
          </div>
          <Button type="submit" className="w-full mt-6" disabled={isLoading}>
            {isLoading ?
              <>
                <Loader2Icon className="animate-spin" />
                Loading...
              </>
              : 'Check your inbox'}
          </Button>
          <p className="text-shade-07 text-center mt-4">Have your password?
            <Link href="signup" className="underline-offset-4 text-primary-06 font-bold hover:underline ml-2">
              Sign in
            </Link>
          </p>
        </form>
      </div>
  )
}

export default ResetPassword