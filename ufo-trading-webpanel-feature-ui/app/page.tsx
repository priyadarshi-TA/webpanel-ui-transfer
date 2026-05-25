"use client";
import { selectAccessToken } from "@/rtk/slices/authSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function Home() {
  const token = useSelector(selectAccessToken);
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.replace("/portfolio");
    } else {
      router.replace("/auth/login");
    }
  }, [token]);
  return (
    <></>
  );
}
