import type {
  ConversationCard,
  ConversationsResponse,
  CreateChannelDto,
  CreateConversationResponse,
  Message,
  MessagesResponse,
  Params,
  Response,
} from "@/types";
import { baseApi } from ".";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getConversations: builder.query<ConversationsResponse, void>({
      query: () => ({
        url: "/message",
        method: "GET",
      }),
    }),

    getMessages: builder.query<MessagesResponse, Params>({
      query: ({ chatId, ...params }) => ({
        url: `/message/${chatId}/messages`,

        method: "GET",
        params,
      }),
    }),

    createConversation: builder.mutation<
      ConversationCard,
      CreateChannelDto
    >({
      query: (body) => ({
        url: "/message",
        method: "POST",
        body,
      }),
      transformResponse: (response: CreateConversationResponse) =>
        response.data,
    }),

    sendMessage: builder.mutation<
      Response<Message>,
      { chatId: string; content: string }
    >({
      query: ({ chatId, content }) => ({
        url: `/message/${chatId}/messages`,
        method: "POST",
        body: { content },
      }),
    }),
  }),
});

export const {
  useGetConversationsQuery,
  useGetMessagesQuery,
  useCreateConversationMutation,
  useSendMessageMutation,
} = chatApi;



