import { config } from "@/config";
import type { RootState } from "@/store";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: config.apiUrl + "/api/v1", // Replace with your API base URL
  // baseUrl: config.apiUrl, // Replace with your API base URL
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    // Add auth token if available
    const token = (getState() as RootState).auth?.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQuery,
  tagTypes: [
    "User",
    "Rooms",
    "Chat",
    "Goals",
    "Tasks",
    "Notification",
    "Progress",
    "Achievements",
    "AiMessages",
    "Follower",
    "BlockedUsers",
  ],
  keepUnusedDataFor: 60,
  refetchOnMountOrArgChange: 30,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: () => ({}),
});
