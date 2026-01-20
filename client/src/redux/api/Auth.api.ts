// services/auth/Auth.api.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import type {
  SignupRequest,
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  ProfileRequest,
  ProfileResponse,
  SignupResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest
} from "@/lib/types/auth.types";
import { AUTH_ENDPOINTS } from "@/utils/urls";

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery: axiosBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
  }),

  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      queryFn: async (data, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.LOGIN,
          method: "POST",
          body: data,
        });
      },
    }),

    signup: builder.mutation<SignupResponse, SignupRequest>({
      queryFn: async (data, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.SIGNUP,
          method: "POST",
          body: data,
        });
      },
    }),
    verifyEmail: builder.mutation<{ message: string }, {token:string}>({
      queryFn: async (data, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.VERIFY_EMAIL(data.token),
          method: "POST",
        });
      },
    }),

    forgotPassword: builder.mutation<{ message: string }, ForgotPasswordRequest>({
      queryFn: async (data, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.FORGOT_PASSWORD,
          method: "POST",
          body: data,
        });
      },
    }),

    resetPassword: builder.mutation<{ message: string }, ResetPasswordRequest>({
      queryFn: async (data, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.RESET_PASSWORD(data.token),
          method: "POST",
          body: { password: data.password },
        });
      },
    }),

    updateProfile: builder.mutation<ProfileResponse, ProfileRequest>({
      queryFn: async (data, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.PROFILE,
          method: "PUT",
          body: data,
        });
      },
    }),

    logout: builder.mutation<LogoutResponse, void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: AUTH_ENDPOINTS.LOGOUT,
          method: "POST",
        });
      },
    }),
  }),
});

export const { useLoginMutation, useSignupMutation,useVerifyEmailMutation, useLogoutMutation, useUpdateProfileMutation, useForgotPasswordMutation, useResetPasswordMutation } = authApi;
