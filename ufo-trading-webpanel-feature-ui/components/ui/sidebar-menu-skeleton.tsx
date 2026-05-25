"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
interface SidebarMenuSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  showIcon?: boolean;
}

export function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}:SidebarMenuSkeletonProps) {
  const [width, setWidth] = React.useState("70%");

  // Run impure code ONLY after render → React is happy.
  React.useEffect(() => {
    setWidth(`${Math.floor(Math.random() * 40) + 50}%`);
  }, []);

  return (
    <div
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" />}
      <Skeleton
        className="h-4 flex-1"
        style={{ width }}
      />
    </div>
  );
}
