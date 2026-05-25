"use client"
import { useRouter } from "next/navigation";
import React, { useEffect } from 'react'

const Settings = () => {
    const router = useRouter();
    useEffect(() => {
        router.replace("/settings/profile");
      }, [router]);
  return (
    <>
    </>
  )
}

export default Settings