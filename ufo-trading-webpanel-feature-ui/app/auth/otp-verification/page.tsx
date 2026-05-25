"use client"
import { Button } from "@/components/ui/button"
import { useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from 'react'
import { X } from "lucide-react";
import { useDispatch } from "react-redux";
import { adminApi } from "@/rtk/baseQuery";
import { toast } from "sonner";
import { VerifyOtpSchema } from "../authSchema";
import { otpForm } from "@/interface/authInterface";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOtpVerificationMutation, useResendOtpMutation } from "@/rtk/endpoints/authApis";
import { setAuth } from "@/rtk/slices/authSlice";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";

const TTL_SECONDS = 60 

const OtpVerification = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token") || null;
  const forgetToken = searchParams.get("forget_token") || null;
  const email = searchParams.get("email");
  const dispatch = useDispatch();
  const [otpVerification] = useOtpVerificationMutation();
  const [resendToken] = useResendOtpMutation();

  const [expiry, setExpiry] = useState<number | null>(() => {
    const saved = Number(localStorage.getItem("otp-expiry"));

    if (!saved || saved <= Date.now()) {
      const newExpiry = Date.now() + TTL_SECONDS * 1000;
      localStorage.setItem("otp-expiry", String(newExpiry));
      return newExpiry;
    }

    return saved;
  });

  const [count, setCount] = useState(() => {
  const saved = Number(localStorage.getItem("otp-expiry"));

  if (!saved || saved <= Date.now()) {
    return TTL_SECONDS;
  }

  return Math.floor((saved - Date.now()) / 1000);
});

  useEffect(() => {
    if (!email) {
      if (window.history.length > 1) {
        router.back();
      } else {
        router.push("/auth/login");
      }
    }
  }, [email]);

  useEffect(() => {
    if (!expiry) return

    const id = setInterval(() => {
      const left = Math.floor((expiry - Date.now()) / 1000)
      setCount(left > 0 ? left : 0)
    }, 1000)

    return () => clearInterval(id)
  }, [expiry])

  
  const resendOtp = useCallback (() => {
    if (!token && !forgetToken)  return;
    try {
      const obj = {
        verification_token: (token || forgetToken)!,
      };
      const response = resendToken(obj).unwrap();
      const responseData = response as { data?: { message?: string } };
      toast.success(responseData?.data?.message || "Otp sent successfully");
    } catch (error: unknown) {
      const errData = error as { data?: { detail?: string } };
      toast.error(errData?.data?.detail || "Something went wrong");
    }
  }, [token, forgetToken, resendToken])

  const { handleSubmit, control, setValue } = useForm<otpForm>({
    resolver: zodResolver(VerifyOtpSchema),
  });

  
  const handleResend = useCallback(() => {
    const newExpiry = Date.now() + TTL_SECONDS * 1000
    localStorage.setItem("otp-expiry", String(newExpiry))
    setExpiry(newExpiry)
    setCount(TTL_SECONDS)
      resendOtp()
      setValue("otp", "");
  }, [setExpiry, setCount, resendOtp, setValue])

  const onSubmit = async (data: otpForm) => {
    if (!token && !forgetToken) {
      toast.error("Invalid or missing verification token.");
      return;
    }
    try {
        const obj = {
          otp: data.otp,
          verification_token: (token || forgetToken)!,
          purpose: token ? 'signup_verification' : 'reset_password'
        };
      const response = await otpVerification(obj).unwrap();
      const responseData = response as { data?: { message?: string } };
      toast.success(responseData?.data?.message || "Otp verified successfully");

      setExpiry(0)

      if (token) {
        dispatch(setAuth({
            accessToken: response.access_token,
            refreshToken: response.refresh_token ?? "",
            userId: response.user_id,
            email: response.email,
            name: response.name,
        }));
        dispatch(adminApi.util.resetApiState());
        router.push("/portfolio");
      }else if (forgetToken) {
        router.push("/auth/change-password?reset_token=" + response?.reset_token);
      }
    } catch (error: unknown) {
      const errData = error as { data?: { detail?: string } };
      toast.error(errData?.data?.detail || "Something went wrong");
      setValue("otp", "");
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
        <h1 className="text-h5 sm:text-h4 font-normal text-t-primary text-center mb-8 sm:mb-4">Verify Your OTP!</h1>
        <p className="text-center mb-2">A 4 digit code has been sent to</p>
        <p className="text-center text-base mb-5 text-primary-06">{email}</p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div className="flex justify-center mb-2">
              <Controller
                control={control}
                name="otp"
                defaultValue=""
                render={({ field }) => (
                  <InputOTP
                    maxLength={4}
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(value);
                      if (value.length === 4) {
                        handleSubmit(onSubmit)();
                      }
                    }}
                    autoFocus
                    pattern={REGEXP_ONLY_DIGITS}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="size-14 rounded-lg text-xl" />
                      <InputOTPSlot index={1} className="size-14 rounded-lg text-xl" />
                      <InputOTPSlot index={2} className="size-14 rounded-lg text-xl" />
                      <InputOTPSlot index={3} className="size-14 rounded-lg text-xl" />
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />
            </div>
          </form>
          <div className="flex justify-center mb-3">
            <div className=" mx-auto text-sm inline-block bg-shade-04 text-primary-700 px-3 py-1 rounded-full font-medium font-montserrat">
              {`00:${count.toString().padStart(2, "0")}`}
            </div>
          </div>
          <p className=" text-base font-medium text-center text-shade-08">
            Didn’t Receive OTP?{" "}
            <button
              onClick={handleResend}
              disabled={count > 0}
              className="font-semibold disabled:text-shade-06"
            >
              Resend
            </button>
          </p>
      </div>
  )
}

export default OtpVerification