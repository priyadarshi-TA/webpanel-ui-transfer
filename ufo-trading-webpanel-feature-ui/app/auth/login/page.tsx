"use client"
import { Button } from "@/components/ui/button"
import { FormErrorMessage } from "@/components/ui/formErrorMessage"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import React, { useEffect, useState } from 'react'
import { FieldError, useForm } from "react-hook-form"
import { Loader2Icon, X, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation"
import { useLoginMutation } from "@/rtk/endpoints/authApis"
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "../authSchema"
import { LoginForm } from "@/interface/authInterface"
import { useDispatch, useSelector } from "react-redux"
import { selectAccessToken, setAuth } from "@/rtk/slices/authSlice"
import { toast } from "sonner"
import { adminApi } from "@/rtk/baseQuery"

const Login = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const authToken = useSelector(selectAccessToken);
  const [showPassword, setShowPassword] = useState(false);
  const [login, { isLoading }] = useLoginMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(LoginSchema),
  });

  useEffect(() => {
    if (authToken) {
      router.replace("/portfolio");
    }
  }, [authToken]);
  
  const onSubmit = async (data: LoginForm) => {
    try {
      const obj = {
        email: data.email,
        password: data.password,
      }
      const response = await login(obj).unwrap();
      
      toast.success("Login successfully");
      dispatch(setAuth({
          accessToken: response.access_token,
          refreshToken: response.refresh_token ?? "",
          userId: response.user_id,
          email: response.email,
          name: response.name,
        }));
        dispatch(adminApi.util.resetApiState());
      router.push("/portfolio");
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
        <h1 className="text-h5 sm:text-h4 font-normal text-t-primary text-center mb-8 sm:mb-12">Welcome back!</h1>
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
            <div className="grid gap-2">
              <div className="relative">
                <div className="flex items-center border-ring ring-ring/50">
                  <Label htmlFor="password" innerLabel>Password</Label>
                </div>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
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
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 
                    <EyeOff className="text-base"/>
                  : <Eye className="text-base"/>}
                </Button>
              </div>
              <FormErrorMessage fieldError={errors.password as FieldError} />
            </div>
          </div>
          <div className="text-right mt-2">
            <Link href="reset-password" className="text-caption text-xs transition-colors hover:text-t-primary leading-[1.8]">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" className="w-full mt-6" disabled={isLoading}>
            {isLoading ?
              <>
                <Loader2Icon className="animate-spin" />
                Login in...
              </>
              : 'Login'}
          </Button>
          <p className="text-shade-07 text-center mt-4">Don&apos;t have an account?
            <Link href="signup" className="underline-offset-4 text-primary-06 font-bold hover:underline ml-2">
              Sign up
            </Link>
          </p>
        </form>
      </div>
  )
}

export default Login