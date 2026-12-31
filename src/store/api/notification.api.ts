import { config } from "@/config";
import type { Response } from "@/types";
import type { Notification, NotificationData } from "@/types/notification";
import { baseApi } from ".";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    notification: builder.query<NotificationData, void>({
      query: () => ({
        url: "notification/all",
        method: "GET",
      }),
      providesTags: ["Notification"],
      transformResponse: (response: Response<NotificationData>) =>
        response.data || [],
    }),

    readNotification: builder.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `notification/read/${id}`,
        method: "POST",
      }),
      invalidatesTags: ["Notification"],
    }),

    notificationSSE: builder.query<Notification[], void>({
      queryFn: () => ({ data: [] }),
      async onCacheEntryAdded(
        _,
        { cacheDataLoaded, cacheEntryRemoved, dispatch },
      ) {
        // Use object wrapper to avoid TypeScript narrowing issues
        const sseRef: { current: EventSource | null } = { current: null };
        let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

        const connect = () => {
          try {
            const baseUrl = config.apiUrl;

            sseRef.current = new EventSource(`${baseUrl}/notification/sse`, {
              withCredentials: true,
            });

            sseRef.current.onopen = () => {
              console.log("✅ SSE Connection opened");
            };

            // Listen for the FOLLOW_REQUEST event specifically
            sseRef.current.addEventListener("FOLLOW_REQUEST", (event) => {
              console.log("📨 FOLLOW_REQUEST received:", event.data);
              dispatch(baseApi.util.invalidateTags(["Notification"]));
            });

            sseRef.current.addEventListener("MESSAGE", (event) => {
              console.log("📨 MESSAGE received:", event.data);
              dispatch(baseApi.util.invalidateTags(["Notification"]));
            });

            // Default message handler (fallback for all events)
            sseRef.current.onmessage = (event) => {
              console.log("📨 Default message received:", event.data);
              dispatch(baseApi.util.invalidateTags(["Notification"]));
            };

            sseRef.current.onerror = (error) => {
              console.error("❌ SSE Error:", error);
              sseRef.current?.close();

              // Attempt to reconnect after 5 seconds
              console.log("🔄 Attempting to reconnect in 5 seconds...");
              reconnectTimeout = setTimeout(() => {
                connect();
              }, 5000);
            };
          } catch (error) {
            console.error("💥 SSE Connection Error:", error);
          }
        };

        try {
          await cacheDataLoaded;
          connect();
        } catch (error) {
          console.error("💥 Cache Entry Error:", error);
        }

        await cacheEntryRemoved;
        console.log("🔴 Closing SSE connection");
        if (reconnectTimeout) {
          clearTimeout(reconnectTimeout);
        }
        sseRef.current?.close();
      },
    }),
  }),
});

export const {
  useNotificationQuery,
  useReadNotificationMutation,
  useNotificationSSEQuery,
} = notificationApi;
