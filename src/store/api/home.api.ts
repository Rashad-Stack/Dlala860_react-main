import type { Plan, Subscription } from "@/types";
import { baseApi } from ".";

export const homeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    plans: builder.query<Plan[], void>({
      query: () => ({
        url: "/plans",
        method: "GET",
      }),
    }),

    subscription: builder.mutation<void, Subscription>({
      query: (body) => ({
        url: "/subscription/create",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { usePlansQuery, useSubscriptionMutation } = homeApi;
