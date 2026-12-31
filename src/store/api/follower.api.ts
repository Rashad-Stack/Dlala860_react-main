import type { Response, TFollower } from "@/types";
import { baseApi } from ".";

export const roomApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendRequest: builder.mutation({
      query: ({ addresseeId }: { addresseeId: string }) => ({
        url: "friendship/request",
        method: "POST",
        body: { addresseeId },
      }),
      invalidatesTags: ["Follower"],
      transformErrorResponse: (response) => response.data,
    }),

    acceptRequest: builder.mutation({
      query: ({ requestId }: { requestId: string }) => ({
        url: "friendship/accept",
        method: "POST",
        body: { friendshipId: requestId },
      }),
      invalidatesTags: ["Follower"],
      transformErrorResponse: (response) => response.data,
    }),

    rejectRequest: builder.mutation({
      query: ({ requestId }: { requestId: string }) => ({
        url: "friendship/reject",
        method: "POST",
        body: { requestId },
      }),
      invalidatesTags: ["Follower"],
      transformErrorResponse: (response) => response.data,
    }),

    removeFollower: builder.mutation({
      query: ({ followerId }: { followerId: string }) => ({
        url: `friendship/${followerId}/unfriend`,
        method: "DELETE",
      }),
      invalidatesTags: ["Follower"],
    }),

    cancelRequest: builder.mutation({
      query: ({ requestId }: { requestId: string }) => ({
        url: `friendship/${requestId}/cancel`,
        method: "DELETE",
      }),
      invalidatesTags: ["Follower"],
    }),

    blockUser: builder.mutation({
      query: ({ userId }: { userId: string }) => ({
        url: `friendship/${userId}/block`,
        method: "POST",
      }),
      invalidatesTags: ["Follower", "BlockedUsers"],
    }),

    unblockUser: builder.mutation({
      query: ({ userId }: { userId: string }) => ({
        url: `friendship/${userId}/unblock`,
        method: "POST",
      }),
      invalidatesTags: ["Follower", "BlockedUsers"],
    }),

    followers: builder.query<TFollower[], void>({
      query: () => ({
        url: "friendship/my-friends",
        method: "GET",
      }),
      providesTags: ["Follower"],
      transformResponse: (response: Response<TFollower[]>) => response.data,
    }),

    followings: builder.query<string[], void>({
      query: () => ({
        url: "friendship/followings",
        method: "GET",
      }),
      transformResponse: (response: { followings: string[] }) =>
        response.followings,
    }),

    followerRequests: builder.query<string[], void>({
      query: () => ({
        url: "friendship/requests",
        method: "GET",
      }),
      transformResponse: (response: { requests: string[] }) =>
        response.requests,
    }),
  }),
});

export const {
  useSendRequestMutation,
  useAcceptRequestMutation,
  useRejectRequestMutation,
  useRemoveFollowerMutation,
  useCancelRequestMutation,
  useBlockUserMutation,
  useUnblockUserMutation,
  useFollowersQuery,
  useFollowingsQuery,
  useFollowerRequestsQuery,
} = roomApi;
