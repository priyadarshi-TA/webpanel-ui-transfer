import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { CustomSheetProps } from "@/interface/sharedInterface"
import { useRef } from "react"

const CustomSheet = ({ 
  open, 
  setOpen, 
  title, 
  description, 
  children, 
  primaryLabel, 
  secondaryLabel, 
  onPrimaryAction,
  onSecondaryAction, 
  primaryDisabled,
  size="sm",
  disabledActions = false,
  primaryScrollToBottom = false,
}:CustomSheetProps) => {
  const bodyRef = useRef<HTMLDivElement | null>(null)
  const handlePrimaryClick = async () => {
    try {
      // Run internal behavior
      if (primaryScrollToBottom && bodyRef.current) {
        bodyRef.current.scrollTo({
          top: bodyRef.current.scrollHeight,
          behavior: "smooth",
        });
        await new Promise((r) => setTimeout(r, 200));
      }


      // Call external handler (other file)
      if (onPrimaryAction) await onPrimaryAction();
    } catch {
      if (onPrimaryAction) await onPrimaryAction();
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen} >
      <SheetContent size={size} aria-describedby={description ? undefined : undefined} >
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && description.trim() !== "" && (
            <SheetDescription>{description}</SheetDescription>
          )}
        </SheetHeader>
        <div ref={bodyRef} className="flex flex-col flex-1 gap-4 overflow-y-auto">
          {children}
        </div>
        {!disabledActions && (
        <SheetFooter>
          {secondaryLabel ? (
            onSecondaryAction ? (
              <Button size="sm" variant="outline" onClick={onSecondaryAction}>
                {secondaryLabel}
              </Button>
            ) : (
              <SheetClose asChild>
                <Button size="sm" variant="secondary">
                  {secondaryLabel}
                </Button>
              </SheetClose>
            )
          ) : null}
          <Button disabled={primaryDisabled} size={"sm"} onClick={handlePrimaryClick}>{primaryLabel}</Button>
        </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

export default CustomSheet