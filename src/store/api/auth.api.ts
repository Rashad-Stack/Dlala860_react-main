import type { Response, TUser } from "@/types";
import type {
  LoginDto,
  LoginResponse,
  RegisterDto,
} from "@/types/auth";
import type { ErrorResponse } from "react-router";
import { baseApi } from ".";
import { login, logout } from "../slices/auth.slice";
import type { ReportsCardsResponse } from "@/types/reportsCards";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<TUser, void>({
      query: () => "/user/me",
      providesTags: ["User"],
      transformResponse: (response: Response<TUser & { token?: string }>) =>
        response.data,
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          // If backend returns token in me response (even if indirectly), sync it
          if (data && "token" in data && data.token) {
            dispatch(login({ token: data.token as string }));
          }
        } catch {
          // console.log("getMe sync skipped (normal for refresh flow)");
        }
      },
    }),

    login: builder.mutation<Response<LoginResponse>, LoginDto>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User"],
      transformErrorResponse: (response: ErrorResponse) => response,
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          // You can dispatch additional actions here if needed
          dispatch(login({ token: data.data.token }));
        } catch {
          // console.error("Login failed:", error);
          dispatch(logout());
        }
      },
    }),

    register: builder.mutation<Response<TUser & { token: string }>, RegisterDto>({
      query: (newUser) => ({
        url: "/user",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"],
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          // The backend returns the user object directly in 'data'
          // and the whole thing is wrapped in a 'Response' object.
          const token = data.data?.token;
          if (token) {
            // console.log("✅ Token captured from registration, syncing to state...");
            dispatch(login({ token }));
          }
        } catch {
          // console.error("❌ Auto-login after registration failed:", error);
        }
      },
    }),

    logout: builder.mutation<Response<null>, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["User"],
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
          // Clear Redux auth state
          dispatch(logout());
          // Reset all API cache to clear user data
          dispatch(baseApi.util.resetApiState());
        } catch {
          // console.error("Logout failed:", error);
        }
      },
    }),

    streamToken: builder.query<string, void>({
      query: () => ({
        url: "/stream/token",
        method: "GET",
      }),
      transformResponse: (response: Response<{ streamToken: string }>) =>
        response?.data?.streamToken || "",
    }),

    forgotPassword: builder.mutation<Response<null>, { email: string, forgetPasswordRedirectUrl:string }>({
      query: (payload) => ({
        url: "/auth/forget-password",
        method: "POST",
        body: payload,
      }),
    }),

    resetPassword: builder.mutation<
      Response<null>,
      { token: string; password: string }
    >({
      query: (payload) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: payload,
      }),
      transformErrorResponse: (response: ErrorResponse) => response.data,
    }),
    getReportsCards: builder.query<ReportsCardsResponse, void>({
      query: () => ({
        url: "/user/me/stats",
        method: "GET",
      }),
    }),
    changePassword: builder.mutation<
      Response<null>,
      {
        currentPassword: string;
        newPassword: string;
        confirmNewPassword: string;
      }
    >({
      query: (payload) => ({
        url: "/auth/set-new-password",
        method: "POST",
        body: payload,
      }),
    }),

// Google OAuth Login
googleLogin: builder.mutation<
  Response<{ token: string }>, // expected backend response
  { googleToken: string }      // input argument
>({
  async queryFn({ googleToken }, _api, _extraOptions, baseQuery) {
    try {
      const result = await baseQuery({
        url: "/auth/google",
        method: "POST",
        body: { googleToken }, // send access token to backend
      });

      // Check for RTK Query error
      if ("error" in result && result.error) {
        console.error("Google Auth Error:", result.error);
        return { error: result.error as FetchBaseQueryError };
      }

      // Success
      console.log("Google Auth Success Data:", result.data);
      return { data: result.data as Response<{ token: string }> };
    } catch (error: any) {
      console.error("Google Auth Exception:", error);

      // Return a proper FetchBaseQueryError
      return {
        error: {
          status: "CUSTOM_ERROR",
          data: error?.message || "Google login failed",
          error: "GoogleAuthError",
        } as FetchBaseQueryError,
      };
    }
  },
}),

  }),
});

export const {
  useGetMeQuery,
  useGetReportsCardsQuery,
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useStreamTokenQuery,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useGoogleLoginMutation,
} = authApi;
