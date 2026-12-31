import type { Params, Response, TRoom } from "@/types";
import { baseApi } from ".";

export const roomsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    rooms: builder.query<TRoom[], Params>({
      query: (params) => ({
        url: "/room",
        method: "GET",
        params,
      }),
      providesTags: ["Rooms"],
      transformResponse: (response: Response<TRoom[]>) => response.data || [],
    }),

    myRooms: builder.query<TRoom[], void>({
      query: () => ({
        url: "/room/my-rooms",
        method: "GET",
      }),
      providesTags: ["Rooms"],
      transformResponse: (response: Response<TRoom[]>) => response.data || [],
    }),

    createRoom: builder.mutation<TRoom, Partial<TRoom>>({
      query: (body) => ({
        url: "/room",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Rooms"],
      transformErrorResponse: (response) => response.data,
    }),

    deleteRoom: builder.mutation<{ message: string }, { id: string }>({
      query: ({ id }) => ({
        url: `/room/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Rooms"],
      transformErrorResponse: (response) => response.data,
    }),
  }),
});

export const {
  useRoomsQuery,
  useCreateRoomMutation,
  useMyRoomsQuery,
  useDeleteRoomMutation,
} = roomsApi;
