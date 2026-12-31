import type { Response, TUser } from "@/types";
import { baseApi } from ".";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadProfile: builder.mutation<{ key: string; url: string }, FormData>({
      query: (formData) => ({
        url: "/media/upload",
        method: "POST",
        body: formData,
      }),
      transformErrorResponse: (response) => response.data,
    }),

    updateProfile: builder.mutation<Response<TUser>, Partial<TUser>>({
      query: (profileData) => ({
        url: "/user/me",
        method: "PATCH",
        body: profileData,
      }),
      invalidatesTags: ["User"],
    }),

    countries: builder.query<{ label: string; value: string }[], void>({
      query: () => ({
        url: "https://restcountries.com/v3.1/all?fields=name",
        method: "GET",
      }),
      transformResponse: (response: { name: { common: string } }[]) =>
        response.map((country: { name: { common: string } }) => ({
          label: country?.name?.common,
          value: country?.name?.common,
        })),
    }),

    getUserById: builder.query<TUser, string>({
      query: (id) => ({
        url: `/user/${id}`,
        method: "GET",
      }),
      transformResponse: (response: Response<TUser>) => response.data,
    }),

    getBlockedUsers: builder.query<{ blockedUser: TUser }[], void>({
      query: () => ({
        url: "/user/block-by-me",
        method: "GET",
      }),
      providesTags: ["BlockedUsers"],
      transformResponse: (response: Response<{ blockedUser: TUser }[]>) =>
        response.data,
    }),
  }),
});

export const {
  useUploadProfileMutation,
  useCountriesQuery,
  useUpdateProfileMutation,
  useGetUserByIdQuery,
  useGetBlockedUsersQuery,
} = authApi;
