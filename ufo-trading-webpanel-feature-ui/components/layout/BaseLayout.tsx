"use client";
import { ReactNode, useEffect } from "react"
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import { useSelector } from "react-redux";
import { selectAccessToken } from "@/rtk/slices/authSlice";
import { useRouter } from "next/navigation";

interface BaseLayoutProps {
  children: ReactNode;
  className?: string;
  title?: string;
  newPage?: boolean;
  hideSidebar?: boolean;
  onToggleSidebar?: () => void;
  backButton?: ReactNode;
  actionButtons?: ReactNode;
}

const BaseLayout: React.FC<BaseLayoutProps> = ({ children, title, newPage, hideSidebar, onToggleSidebar, backButton, actionButtons }) => {
  const token = useSelector(selectAccessToken)
  const router = useRouter();
   useEffect(() => {
    if (!token) {
      router.replace("/auth/login");
    }
  }, [token]);

  if (!token) return null;
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 flex flex-col ttransition-[width] duration-200 ease-linear w-[calc(100%-var(--sidebar-width))]">
        <AppHeader
          title={title}
          newPage={newPage}
          hideSidebar={hideSidebar}
          onToggleSidebar={onToggleSidebar}
          backButton={backButton}
          actionButtons={actionButtons}
        />
        <div className="p-4 flex-1">{children}</div>
      </main>
    </SidebarProvider>
  )
}

export default BaseLayout