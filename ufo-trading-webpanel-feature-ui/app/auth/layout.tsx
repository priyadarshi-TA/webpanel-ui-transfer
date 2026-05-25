"use client";
import { selectAccessToken } from "@/rtk/slices/authSlice";
import { useRouter } from "next/navigation";
import React, { ReactNode, useEffect } from 'react'
import { useSelector } from "react-redux";
interface AuthLayoutProps {
  children: ReactNode;
}
const AuthLayout = ({ children }: AuthLayoutProps) => {
  const token = useSelector(selectAccessToken);
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.replace("/portfolio");
    }
  }, [token]);

  return (
   <div className="min-h-screen relative bg-cover bg-[position:80%_100%] lg:bg-top-right bg-no-repeat bg-[url('/images/login-bg.png')]">
      <div className="grid place-items-center p-4 min-h-screen">
        <div className="w-full max-w-lg space-y-6 relative">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout