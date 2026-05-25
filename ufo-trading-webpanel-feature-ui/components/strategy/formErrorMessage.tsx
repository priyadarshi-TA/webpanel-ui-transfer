import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"

type RHFError =
  | FieldError
  | Merge<FieldError, FieldErrorsImpl>
  | undefined

interface Props {
  fieldError?: RHFError
  className?: string
}

export function FormErrorMessage({
  fieldError,
  className,
}: Props) {
  if (
    !fieldError ||
    typeof fieldError !== "object" ||
    !("message" in fieldError) ||
    typeof fieldError.message !== "string"
  ) {
    return null
  }

  return (
    <p className={`text-destructive text-xs ${className ?? ""}`}>
      {fieldError.message}
    </p>
  )
}
