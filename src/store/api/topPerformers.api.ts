import { baseApi } from ".";
import type { TopPerformersResponse } from "@/types/topPerformers";

export type LeaderboardPeriod = "WEEKLY" | "MONTHLY" | "ALL_TIME";

export const topPerformersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    
    getTopPerformers: builder.query<TopPerformersResponse, void>({
      query: () => ({
        url: "/leaderboard",
        method: "GET",
      }),
      providesTags: ["Progress"],
    }),

   
    getLeaderboardByPeriod: builder.query<
      TopPerformersResponse,
      LeaderboardPeriod | void
    >({
      query: (period = "WEEKLY") => ({
        url: "/leaderboard",
        method: "GET",
        params: { period },
      }),
      providesTags: ["Progress"],
    }),
  }),
});

export const {
  useGetTopPerformersQuery,
  useGetLeaderboardByPeriodQuery,
} = topPerformersApi;
