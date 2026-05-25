import { adminApi } from "../baseQuery";
import type { AuthResponse, ChangePasswordPayload, ForgotPayload, LoginPayload, OtpPayload, resendPayload, SIgnupPayload, SignUpResponse } from "../types";

export const authAPI = adminApi.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<AuthResponse, LoginPayload>({
            query: (payload) => ({
                url: '/auth/login',
                method: 'POST',
                body: payload
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: '/auth/signout',
                method: 'POST',
            }),
        }),
        signup: builder.mutation<SignUpResponse, SIgnupPayload>({
            query: (payload) => ({
                url: '/auth/signup/start',
                method: 'POST',
                body: payload
            }),
        }),
        otpVerification: builder.mutation<AuthResponse, OtpPayload>({
            query: (payload) => ({
                url: '/auth/verify-otp',
                method: 'POST',
                body: payload
            }),
        }),
        forgotPassword: builder.mutation<SignUpResponse, ForgotPayload>({
            query: (payload) => ({
                url: '/auth/forgot/start',
                method: 'POST',
                body: payload
            }),
        }),
        resendOtp: builder.mutation<SignUpResponse, resendPayload>({
            query: (payload) => ({
                url: '/auth/resend-otp',
                method: 'POST',
                body: payload
            }),
        }),
        changePassword: builder.mutation<{success: boolean}, ChangePasswordPayload>({
            query: (payload) => ({
                url: '/auth/reset/confirm',
                method: 'POST',
                body: payload
            }),
        }),
    }),
})

export const {
  useLoginMutation,
  useLogoutMutation,
  useSignupMutation,
  useOtpVerificationMutation,
  useForgotPasswordMutation,
  useChangePasswordMutation,
  useResendOtpMutation
} = authAPI;