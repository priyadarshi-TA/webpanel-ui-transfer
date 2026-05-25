"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React, { useState } from 'react'
import { Loader2Icon, X, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSignupMutation } from "@/rtk/endpoints/authApis";
import { SIgnupForm } from "@/interface/authInterface";
import { Controller, FieldError, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignupSchema } from "../authSchema";
import { FormErrorMessage } from "@/components/ui/formErrorMessage";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";

const Signup = () => {
  const router = useRouter();
  
  const [showPassword, setShowPassword] = useState({
      new: false,
      confirm: false,
  });
    const [login, { isLoading }] = useSignupMutation();

  const { register, handleSubmit, formState: { errors }, control } = useForm<SIgnupForm>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      agree_to_terms: false,
    },
  });
  const onSubmit = async (data: SIgnupForm) => {
    try {
      const obj = {
        email: data.email,
        full_name: data.full_name,
        password: data.password,
        agree_to_terms: data.agree_to_terms
      }
      const response = await login(obj).unwrap();
      
      toast.success("Signup successfully");
      router.push(`/auth/otp-verification?token=${response.verification_token}&email=${data.email}`);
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
      <h1 className="text-h5 sm:text-h4 font-normal text-t-primary text-center mb-8 sm:mb-12">Create an account</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-6">
          <div className="grid gap-2">
            <div className="relative">
              <Label htmlFor="name" innerLabel>Full name</Label>
              <Input
                id="full_name"
                type="text"
                placeholder="Full Name"
                innerLabel
                aria-invalid={!!errors.full_name}
                {...register('full_name')}
              />
            </div>
            <FormErrorMessage fieldError={errors.full_name as FieldError} />
          </div>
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
            <FormErrorMessage fieldError={errors.email as FieldError} />
          </div>
          <div className="grid gap-2">
            <div className="relative">
              <div className="flex items-center border-ring ring-ring/50">
                <Label htmlFor="password" innerLabel>Password</Label>
              </div>
              <Input
                id="password"
                type={showPassword.new ? "text" : "password"}
                placeholder="Password"
                className="pr-10"
                innerLabel
                aria-invalid={!!errors.password}
                {...register('password')} 
                />
              <Button
                type="button"
                variant="link"
                className="absolute right-1 top-1/2 -translate-y-1/2 pl-0! py-0 pr-3! text-t-secondary hover:text-t-primary"
                onClick={() =>
                    setShowPassword((prev) => ({ ...prev, new: !prev.new }))
                }
              >
                {showPassword.new ? <EyeOff className="text-base"/> : <Eye className="text-base"/>}
              </Button>
            </div>
            <FormErrorMessage fieldError={errors.password as FieldError} />
          </div>
          <div className="grid gap-2">
            <div className="relative">
              <div className="flex items-center border-ring ring-ring/50">
                <Label htmlFor="password" innerLabel>Confirm password</Label>
              </div>
              <Input
                id="confirmPassword"
                type={showPassword.confirm ? "text" : "password"}
                placeholder="Confirm password"
                className="pr-10"
                innerLabel
                aria-invalid={!!errors.confirmPassword}
                {...register('confirmPassword')} 
                />
              <Button
                type="button"
                variant="link"
                className="absolute right-1 top-1/2 -translate-y-1/2 pl-0! py-0 pr-3! text-t-secondary hover:text-t-primary"
                onClick={() =>
                  setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))
                }
              >
                {showPassword.confirm ? <EyeOff className="text-base"/> : <Eye className="text-base"/>}
              </Button>
            </div>
            <FormErrorMessage fieldError={errors.confirmPassword as FieldError} />
          </div>
          <div>
            <Controller
              name="agree_to_terms"
              control={control}
              render={({ field }) => (
                <div className="flex items-start gap-3 mb-2">
                  <Checkbox
                    id="agree_to_terms"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked)}
                  />

                  <label
                    htmlFor="agree_to_terms"
                    className="text-sm font-medium leading-5 cursor-pointer"
                  >
                    I agree to the Terms of service and privacy policy
                  </label>
                </div>
              )}
            />
            <FormErrorMessage className="flex-1 w-full" fieldError={errors.agree_to_terms as FieldError} />
          </div>
        </div>
        <Button type="submit" className="w-full mt-6" disabled={isLoading}>
          {isLoading ?
            <>
              <Loader2Icon className="animate-spin" />
              Creating an account...
            </>
            : 'Create an account'}
        </Button>
        <p className="text-shade-07 text-center mt-4">Already have an account?
          <Link href="login" className="underline-offset-4 text-primary-06 font-bold hover:underline ml-2">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Signup