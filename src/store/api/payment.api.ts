import { baseApi } from ".";

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
   checkout: builder.mutation<
  { sessionId: string; url: string },
  { planId: string; billingCycle: string }
>({
  query: (body) => ({
    url: "/subscription/checkout",
    method: "POST",
    body,
  }),
}),

deleteSubscription: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (subscriptionId) => ({
        url: `/subscription/${subscriptionId}`,
        method: "DELETE",
      }),
    }),

  }),
});

export const { useCheckoutMutation, useDeleteSubscriptionMutation  } = paymentApi;
