"use client"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import Images from "@/utils/images";
import { Button } from "@/components/ui/button";
// import { clearAuth, selectAccessToken, selectUser } from "@/rtk/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
// import { useLogoutMutation } from "@/rtk/endpoints/authApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { getInitials } from "@/utils/helpers";
import Link from "next/link";
import {Settings, LogOut} from "lucide-react"
import { clearAuth, selectAccessToken, selectAuth } from "@/rtk/slices/authSlice";
import { useLogoutMutation } from "@/rtk/endpoints/authApis";
import { CustomDialog } from "../CustomDialog/CustomDialog";

const User = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();
  const navigate = useRouter();
  const [open, setOpen] = useState(false);

  const data = useSelector(selectAuth);
  const initials = data?.name
    ?.split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase() ?? "";
  
  const handleLogout = async () => {
    try {
      const response = await logout({}).unwrap();
      setOpen(false);
      dispatch(clearAuth());
      if (response?.success) {
        toast.success("Logout successfully");
        navigate.push("/auth/login");
      }
    } catch (error: unknown) {
      const errData = error as { data?: { response?: { message?: string } } };
      toast.error(errData?.data?.response?.message || "Something went wrong");
      console.error("Logout failed:", error);
    }
  }
  return (
    <>
      <DropdownMenu onOpenChange={setIsOpen}>
        {isOpen && (
          <div className="fixed inset-0 z-30 bg-t-purple-02/90 transition-all duration-300"></div>
        )}
        <DropdownMenuTrigger asChild>
          <Button variant="circle" className="p-0 size-10 sm:size-12 font-semibold rounded-wxl focus-visible:ring-0 bg-secondary border border-stroke-subtle">
            <p>{initials}</p>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-67.5" align="end" forceMount>
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Settings />
                Settings
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setOpen(true)} >
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <CustomDialog
        open={open}
        onOpenChange={setOpen}
        icon={<LogOut className="h-5 w-5" />}
        title="Logout?"
        description="Are you sure you want to logout?"
        secondaryAction={{
          label: "Cancel",
          onClick: () => setOpen(false),
        }}
        primaryAction={{
          label: "Logout",
          onClick: () => {
            handleLogout();
          },
        }}
      />
    </>
  )
}

export default User;