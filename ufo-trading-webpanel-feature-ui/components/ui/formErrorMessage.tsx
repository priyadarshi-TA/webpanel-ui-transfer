import React from "react";
import { FieldError } from "react-hook-form";

interface FormErrorMessageProps {
  fieldError?: FieldError | undefined;
  className?: string;
}

export const FormErrorMessage: React.FC<FormErrorMessageProps> = ({ fieldError, className }) => {
  if (!fieldError?.message) return null;

  return (
    <p className={`text-destructive text-xs ${className}`}>
      {String(fieldError.message)}
    </p>
  );
};
