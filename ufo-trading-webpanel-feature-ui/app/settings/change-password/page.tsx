"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FormErrorMessage } from "@/components/ui/formErrorMessage"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React, { useState } from 'react'
import { FieldError, useForm } from "react-hook-form"
import { ChangePasswordSchema } from "../settingSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { changePasswordForm } from "@/interface/settingsInterface"
import { Loader2Icon, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner"
import { useSettingChangePasswordMutation } from "@/rtk/endpoints/settingsApis"

const ChangePassword = () => {
  const [showPassword, setShowPassword] = useState({
      old: false,
      new: false,
      confirm: false,
    });
  const [changePassword, { isLoading }] = useSettingChangePasswordMutation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<changePasswordForm>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(ChangePasswordSchema),
  });

  const onSubmit = async (data: changePasswordForm) => {
    try {
      const obj = {
        new_password: data.newPassword,
        old_password: data.oldPassword,
      }
      const response = await changePassword(obj).unwrap();
      if(response.success) {
        toast.success("Password changed successfully");
        reset();
      }
    } catch (error: unknown) {
      const errData = error as { data?: { detail?:  string } };
      toast.error(errData?.data?.detail || "Something went wrong");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 relative mb-8">
              <div className="relative">
                <div className="flex items-center border-ring ring-ring/50">
                  <Label htmlFor="oldPassword" innerLabel>Password</Label>
                </div>
                <Input
                  id="oldPassword"
                  type={showPassword.old ? "text" : "password"}
                  placeholder="Enter password"
                  innerLabel
                  aria-invalid={!!errors?.oldPassword}
                  {...register('oldPassword')}
                />
                <Button
                  type="button"
                  variant="link"
                  className="absolute right-1 top-1/2 -translate-y-1/2 pl-0! py-0 pr-3! text-t-secondary hover:text-t-primary"
                  onClick={() =>
                    setShowPassword((prev) => ({ ...prev, old: !prev.old }))
                  }
                  >
                  {showPassword.old ? <EyeOff className="text-base"/> : <Eye className="text-base"/>}
                </Button>
              </div>
              <FormErrorMessage fieldError={errors?.oldPassword as FieldError} />
            </div>
            <div className="col-span-1 relative mb-8">
            <div className="relative">
              <div className="flex items-center border-ring ring-ring/50">
                <Label htmlFor="newPassword" innerLabel>New password</Label>
                </div>
                <Input
                  id="newPassword"
                  type={showPassword.new ? "text" : "password"}
                  placeholder="Enter new password"
                  innerLabel
                aria-invalid={!!errors?.newPassword}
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
                <FormErrorMessage fieldError={errors?.newPassword as FieldError} />
            </div>
            <div className="col-span-1 relative mb-8">
              <div className="relative">
                <div className="flex items-center border-ring ring-ring/50">
                <Label htmlFor="confirmPassword" innerLabel>Confirm new password</Label>
                </div>
                <Input
                  id="confirmPassword"
                  type={showPassword.confirm ? "text" : "password"}
                  placeholder="Enter confirm new password"
                  innerLabel
                  aria-invalid={!!errors?.confirmPassword}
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
                <FormErrorMessage fieldError={errors?.confirmPassword as FieldError} />
            </div>
          </div>
          <Button type="submit" className="me-auto" disabled={isLoading}>
            {isLoading ?
              <>
                <Loader2Icon className="animate-spin" />
                Loading...
              </>
              : 'Change Password'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default ChangePassword