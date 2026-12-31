import type { Response } from "@/types";
import type { Achievement } from "@/types/achivements";
import type { ProgressChartResponse, ProgressResponse } from "@/types/progress";
import { baseApi } from ".";

export const progressApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProgressCards: builder.query<ProgressResponse, void>({
      query: () => ({
        url: "progress",
        method: "GET",
      }),
      providesTags: ["Progress"],
      transformResponse: (response: Response<ProgressResponse>) =>
        response.data,
    }),

    // weekly and last four weeks study time
    getProgressChart: builder.query<ProgressChartResponse, void>({
      query: () => ({
        url: "progress/chart",
        method: "GET",
      }),
      providesTags: ["Progress"],
      transformResponse: (response: Response<ProgressChartResponse>) =>
        response.data,
    }),

    achievements: builder.query<Achievement[], void>({
      query: () => ({
        url: "achievements",
        method: "GET",
      }),
      providesTags: ["Achievements"],
      transformResponse: (response: Response<Achievement[]>) => response.data,
    }),
  }),
});

export const {
  useGetProgressCardsQuery,
  useGetProgressChartQuery,
  useAchievementsQuery,
} = progressApi;
