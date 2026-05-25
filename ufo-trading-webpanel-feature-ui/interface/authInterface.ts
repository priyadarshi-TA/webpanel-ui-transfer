export interface LoginForm {
    email: string;
    password: string;
}

export interface SIgnupForm {
  full_name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agree_to_terms: boolean;
}
 export interface otpForm {
    otp: string;
    verification_token?: string
    purpose?: string
}
 export interface forgotForm {
    email: string;
}
 export interface changePasswordForm {
  newPassword: string;
  reset_token?: string;
  confirmPassword: string
}
