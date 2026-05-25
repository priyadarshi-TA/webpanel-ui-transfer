export interface CustomSheetProps {
  open: boolean;
  setOpen: (open: boolean) => void;

  title: string;
  description?: string;

  children: React.ReactNode;

  primaryLabel?: string;
  secondaryLabel?: string | null;

  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  size?: "sm" | "lg";
  disabledActions?: boolean;
  primaryDisabled?: boolean;
  primaryScrollToBottom?: boolean
}