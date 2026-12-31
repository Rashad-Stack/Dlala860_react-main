import type { Response, TRoom, TRoomGoal, TRoomTask } from "@/types";
import { baseApi } from ".";

// Room Message interface
export interface RoomMessage {
  id: string;
  content: string;
  createdAt: string;
  senderId: string;
  receiverId: string | null;
  roomId: string;
  sender: {
    id: string;
    username: string;
    avatarUrl: string | null;
    name?: string;
  };
  isRead: boolean;
}

export interface RoomMessagesResponse {
  message: string;
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  data: RoomMessage[];
}

export const roomApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    join: builder.mutation({
      query: ({ roomId }: { roomId: string }) => ({
        url: `room/membership/${roomId}`,
        method: "POST",
      }),
    }),

    leave: builder.mutation({
      query: ({
        roomId,
        focusMinutes,
      }: {
        roomId: string;
        focusMinutes: number;
      }) => ({
        url: `room/membership/${roomId}`,
        method: "DELETE",
        body: {
          focusMinutes,
          endedAt: new Date().toISOString(),
          summary: null,
        },
      }),
    }),

    room: builder.query<TRoom, { roomId: string }>({
      query: ({ roomId }: { roomId: string }) => ({
        url: `room/${roomId}`,
        method: "GET",
      }),
      transformResponse: (response: Response<TRoom>) => response.data,
    }),

    addGoal: builder.mutation({
      query: (body: Partial<TRoomGoal>) => ({
        url: "goal",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Goals"],
      transformErrorResponse: (response) => response.data,
    }),

    goals: builder.query<TRoomGoal[], { roomId: string }>({
      query: ({ roomId }: { roomId: string }) => ({
        url: `goal/${roomId}`,
        method: "GET",
      }),
      providesTags: ["Goals"],
      transformResponse: (response: Response<TRoomGoal[]>) =>
        response.data || [],
    }),

    task: builder.mutation({
      query: ({ title, roomId }: { roomId: string } & Partial<TRoomTask>) => ({
        url: `tasks/${roomId}`,
        method: "POST",
        body: [
          {
            title,
          },
        ],
      }),
      invalidatesTags: ["Tasks"],
      transformErrorResponse: (response) => response.data,
    }),

    tasks: builder.query<TRoomTask[], { roomId: string }>({
      query: ({ roomId }: { roomId: string }) => ({
        url: `tasks/${roomId}`,
        method: "GET",
        params: {},
      }),
      providesTags: ["Tasks"],
      transformResponse: (response: Response<TRoomTask[]>) =>
        response.data || [],
    }),

    deleteTask: builder.mutation({
      query: ({ taskId }: { taskId: string }) => ({
        url: `tasks/${taskId}/remove`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tasks"],
      transformErrorResponse: (response) => response.data,
    }),

    completed: builder.mutation({
      query: ({ taskId }: { taskId: string }) => ({
        url: `tasks/${taskId}/complete`,
        method: "POST",
      }),
      invalidatesTags: ["Tasks"],
      transformErrorResponse: (response) => response.data,
    }),

    inComplete: builder.mutation({
      query: ({ taskId }: { taskId: string }) => ({
        url: `tasks/${taskId}/remove`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tasks"],
      transformErrorResponse: (response) => response.data,
    }),

    getRoomMessages: builder.query<
      RoomMessagesResponse,
      { roomId: string; page?: number; limit?: number }
    >({
      query: ({ roomId, page = 1, limit = 50 }) => ({
        url: `room/${roomId}/messages`,
        method: "GET",
        params: { page, limit },
      }),
    }),
  }),
});

export const {
  useJoinMutation,
  useLeaveMutation,
  useRoomQuery,
  useAddGoalMutation,
  useGoalsQuery,
  useTaskMutation,
  useTasksQuery,
  useDeleteTaskMutation,
  useCompletedMutation,
  useInCompleteMutation,
  useGetRoomMessagesQuery,
} = roomApi;

