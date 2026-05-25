"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CustomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  icon?: React.ReactNode;
  title: string;
  description?: string;

  primaryAction: {
    label: string;
    onClick: () => void;
    loading?: boolean;
  };

  secondaryAction?: {
    label: string;
    onClick: () => void;
  };

  className?: string;
}

export function CustomDialog({
  open,
  onOpenChange,
  icon,
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
}: CustomDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-w-[573px]! w-full rounded-4xl border-0 bg-gradient-to-br from-[#05060B] to-[#0B0F1A] p-12 shadow-2xl",
          className
        )}
      >
        <DialogHeader className="gap-4">
          {icon && (
            <div className="flex size-16 items-center justify-center rounded-full bg-blue-500 mb-4">
              {icon}
            </div>
          )}

          <DialogTitle className="text-3xl font-normal text-white">
            {title}
          </DialogTitle>

          {description && (
            <DialogDescription className="text-base text-secondary-foreground">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="mt-6 flex items-center justify-between gap-4">
          {secondaryAction && (
            <Button
              variant="outline"
              className="flex-1"
              onClick={secondaryAction.onClick}
            >
              {secondaryAction.label}
            </Button>
          )}

          <Button
            className="flex-1"
            onClick={primaryAction.onClick}
            disabled={primaryAction.loading}
          >
            {primaryAction.label}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}