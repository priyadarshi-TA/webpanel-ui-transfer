"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronRight } from "lucide-react"
import Link from "next/link";
import { usePathname } from "next/navigation";
// import { Link, useLocation } from "react-router"
import Images from "@/utils/images";
import Image from "next/image";

type SubMenuItem = {
  title: string;
  url: string
};
type MenuItem = {
  title: string;
  url?: string;
  icon?: string;
  children?: false | SubMenuItem[]
};

// Menu items.
  const items: MenuItem[] = [
    {
      title: "Portfolio",
      url: "/portfolio",
      icon: "icon-portfolio",
    },
    {
      title: "Screener",
      url: "/screener",
      icon: "icon-dashboard",
    },
    {
      title: "Strategy",
      url: "/strategy",
      icon: "icon-strategy",
    },
    {
      title: "Backtest",
      url: "/backtest",
      icon: "icon-backtest",
    },
  ]

const AppSidebar: React.FC = () => {
  const pathname = usePathname()
  return (
    <Sidebar>
      <SidebarHeader>
        <Image src={Images.LOGO} alt="UFO Logo" className="max-w-[48px]" width={50} height={50} />
      </SidebarHeader>
      <SidebarContent className="[scrollbar-color:var(--sidebar-ring)_var(--sidebar-accent)] [scrollbar-width:thin]">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const children = Array.isArray(item.children) ? item.children : [];
                const hasChildren = children.length > 0;
                const isParentActive = hasChildren
                  ? children.some((sub) => pathname.startsWith(sub.url))
                  : (item.url ? pathname.startsWith(item.url) : false)
                return (
                  <SidebarMenuItem key={item.title}>
                    {hasChildren ? (
                      <Collapsible defaultOpen={true} className="group/collapsible">
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton isActive={isParentActive}>
                            {/* {item.icon && <item.icon />} */}
                            <span>{item.title}</span>
                            <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {children.map((sub) => {
                              const isSubActive = pathname.startsWith(sub.url)
                              return (
                                <SidebarMenuSubItem key={sub.title}>
                                  <SidebarMenuSubButton asChild isActive={isSubActive}>
                                    <Link href={sub.url}>{sub.title}</Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              )
                            })}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    ) : (
                      <SidebarMenuButton asChild isActive={isParentActive}>
                        <Link href={item.url ?? "#"}>
                          <i className={`text-xl ${item.icon}`}></i>
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
export default AppSidebar;