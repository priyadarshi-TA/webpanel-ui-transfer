"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { selectAuth } from "@/rtk/slices/authSlice"
import Images from "@/utils/images"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React from 'react'
import { useSelector } from "react-redux"

const SettingTab = () => {
  const pathname = usePathname()
  const isActive = (route: string) => pathname.includes(route)
  
    const data = useSelector(selectAuth);
    const initials = data?.name
      ?.split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .toUpperCase() ?? "";

  return (
    <Card className="p-3! gap-3 sticky top-24 shrink-0 w-100 max-3xl:w-100 max-2xl:w-74 max-lg:hidden">
      <div className="flex flex-col gap-1 ">
        <Link
          className={`group p-3 flex items-center gap-4 min-h-18 rounded-3xl hover:bg-t-purple
            ${isActive("profile") ? "bg-t-purple border" : ""}`}
          href="profile"
        >
          <div className="rounded-full flex justify-center items-center p-0 size-10 sm:size-12 font-semibold bg-shade-04 border border-stroke-subtle">
            <p>{initials}</p>
          </div>
          <div className="flex-1 relative z-2">
            <p className="tex-bdy-1 font-semibold text-sidebar-accent-foreground">Rober smith</p>
            <p className="mt-0.5 text-caption text-secondary-foreground">robersmith@gmail.com</p>
          </div>
        </Link>
        <ul>
          <li>
            <Link
              className={`group p-3 flex items-center gap-4 min-h-18 rounded-3xl hover:bg-t-purple
              ${isActive("change-password") ? "bg-t-purple border" : ""}`}
              href="change-password"
            >
              <div className="relative z-2 flex justify-center items-center shrink-0 size-11 rounded-full bg-shade-04">
                <i className="icon-lock text-2xl" />
              </div>
              <div className="flex-1 relative z-2">
                <p className="tex-bdy-1 font-semibold text-t-primary">Change Password</p>
              </div>
            </Link>
          </li>
          <li>
            <Link
              className={`group p-3 flex items-center gap-4 min-h-18 rounded-3xl hover:bg-t-purple
              ${isActive("api-keys") ? "bg-t-purple border" : ""}`}
              href="api-keys"
            >
              <div className="relative z-2 flex justify-center items-center shrink-0 size-11 rounded-full bg-shade-04">
                <i className="icon-link text-2xl" />
              </div>
              <div className="flex-1 relative z-2">
                <p className="tex-bdy-1 font-semibold text-t-primary">API Keys</p>
              </div>
            </Link>
          </li>
          <li>
            <Link
              className={`group p-3 flex items-center gap-4 min-h-18 rounded-3xl hover:bg-t-purple
              ${isActive("subscription-management") ? "bg-t-purple border" : ""}`}
              href="subscription-management"
            >
              <div className="relative z-2 flex justify-center items-center shrink-0 size-11 rounded-full bg-shade-04">
                <i className="icon-grid text-2xl" />
              </div>
              <div className="flex-1 relative z-2">
                <p className="tex-bdy-1 font-semibold text-t-primary">Subscription Management</p>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </Card>
  )
}

export default SettingTab