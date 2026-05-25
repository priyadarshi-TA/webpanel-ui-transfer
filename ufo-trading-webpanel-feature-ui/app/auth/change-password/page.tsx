"use client"
import { changePasswordForm } from "@/interface/authInterface";
import { useChangePasswordMutation } from "@/rtk/endpoints/authApis";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from 'react'
import { FieldError, useForm } from "react-hook-form";
import { ResetPasswordSchema } from "../authSchema";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormErrorMessage } from "@/components/ui/formErrorMessage";
import { Loader2Icon, X, Eye, EyeOff } from "lucide-react";
import { Label } from "@/components/ui/label";

const ChangePassword = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const token = searchParams.get("reset_token");
  const [showPassword, setShowPassword] = useState({
    new: false,
    confirm: false,
  });
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<changePasswordForm>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(ResetPasswordSchema),
  });
  
  const onSubmit = async (data: changePasswordForm) => {
    if (!token) {
      toast.error("Invalid or missing verification token.");
      return;
    }
    try {
      const obj = {
        new_password: data.newPassword,
        reset_token: token,
      }
      const response = await changePassword(obj).unwrap();
      if(response.success) {
        toast.success("Password changed successfully");
        router.push("/auth/login");
      }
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
        <h1 className="text-h5 sm:text-h4 font-normal text-t-primary text-center mb-8 sm:mb-12">Change Password</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <div className="relative">
                <div className="flex items-center border-ring ring-ring/50">
                  <Label htmlFor="newPassword" innerLabel>New Password</Label>
                </div>
                <Input
                  id="newPassword"
                  type={showPassword.new ? "text" : "password"}
                  placeholder="Enter confirm password"
                  className="pr-10"
                  innerLabel
                  aria-invalid={!!errors.newPassword}
                  {...register('newPassword')} 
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
              <FormErrorMessage fieldError={errors.newPassword as FieldError} />
            </div>
            <div className="grid gap-2">
              <div className="relative">
                <div className="flex items-center border-ring ring-ring/50">
                  <Label htmlFor="confirmPassword" innerLabel>Confirm Password</Label>
                </div>
                <Input
                  id="confirmPassword"
                  type={showPassword.confirm ? "text" : "password"}
                  placeholder="Enter confirm password"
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
          </div>
          <Button type="submit" className="w-full mt-6" disabled={isLoading}>
            {isLoading ?
              <>
                <Loader2Icon className="animate-spin" />
                Loading...
              </>
              : 'Change Password'}
          </Button>
        </form>
      </div>
  )
}

export default ChangePassword