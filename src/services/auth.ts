import { createApi } from "@reduxjs/toolkit/query/react";
import { LoginRequest, NotifSubscribeRequest, SignupRequest } from "@/types";
import { customBaseQueryWithAuthHandling } from "@/services/baseQuery";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: async (args, api, extraOptions) => {
    const result = await customBaseQueryWithAuthHandling(
      args,
      api,
      extraOptions
    );
    console.log("Request Headers:", args.headers);
    return result;
  },

  endpoints: (builder) => ({
    signIn: builder.mutation({
      query: (body: LoginRequest) => ({
        url: "/auth/login",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body,
      }),
    }),
    subscribeNotifications: builder.mutation({
      query: (body: NotifSubscribeRequest) => ({
        url: "/notifications/subscribe",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body,
      }),
    }),
    unsubscribeNotifications: builder.mutation({
      query: (body: NotifSubscribeRequest) => ({
        url: "/notifications/unsubscribe",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body,
      }),
    }),
    signUp: builder.mutation({
      query: (body: SignupRequest) => ({
        url: "/auth/signup",
        method: "POST",
        body,
      }),
    }),
    requestReset: builder.mutation({
      query: (body: { phone_number: string }) => ({
        url: "/auth/request-reset",
        method: "POST",
        body,
      }),
    }),
    resetPassword: builder.mutation({
      query: (body: { reset_token: string; new_password: string }) => ({
        url: "/auth/reset-password",
        method: "POST",
        body,
      }),
    }),
    sendOtp: builder.mutation({
      query: (body: { phone_number: string }) => ({
        url: "/auth/send-otp",
        method: "POST",
        body,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (body: {
        phone_number: string;
        otp: string;
        purpose: string;
      }) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body,
      }),
    }),
    deleteUser: builder.mutation({
      query: () => ({
        url: "/auth/delete",
        method: "POST",
        body: {},
      }),
    }),
  }),
});

export const {
  useSignInMutation,
  useSignUpMutation,
  useRequestResetMutation,
  useResetPasswordMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useDeleteUserMutation,
  useSubscribeNotificationsMutation,
  useUnsubscribeNotificationsMutation,
} = authApi;
