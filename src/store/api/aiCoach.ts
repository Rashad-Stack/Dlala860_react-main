import { baseApi } from ".";

interface SendMessagePayload {
  message: string;
}

interface SendMessageResponse {
  message: string;
}

export interface AiCoachMessage {
  role: "user" | "assistant"|"thinking";
  content: string;
  timestamp: string;
}

interface GetMessagesResponse {
  messages: AiCoachMessage[];
  hasHistory: boolean;
}

export const aiCoachApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendAiMessage: builder.mutation<
  SendMessageResponse,
  SendMessagePayload
>({
  query: (body) => ({
    url: "/ai-coach/chat",
    method: "POST",
    body,
  }),

  async onQueryStarted(arg, { dispatch, queryFulfilled }) {
    // 1️⃣ Add USER message
    dispatch(
      aiCoachApi.util.updateQueryData(
        "getAiMessages",
        undefined,
        (draft) => {
          draft.messages.push({
            role: "user",
            content: arg.message,
            timestamp: new Date().toISOString(),
          });

          // 2️⃣ Add THINKING message
          draft.messages.push({
            role: "thinking",
            content: "Thinking...",
            timestamp: new Date().toISOString(),
          });
        }
      )
    );

    try {
      const { data } = await queryFulfilled;

      // 3️⃣ Remove thinking & add real AI message
      dispatch(
        aiCoachApi.util.updateQueryData(
          "getAiMessages",
          undefined,
          (draft) => {
            // remove thinking message
            draft.messages = draft.messages.filter(
              (m) => m.role !== "thinking"
            );

            // add AI response
            draft.messages.push({
              role: "assistant",
              content: data.message,
              timestamp: new Date().toISOString(),
            });
          }
        )
      );
    } catch (err) {
      // remove thinking on error
      dispatch(
        aiCoachApi.util.updateQueryData(
          "getAiMessages",
          undefined,
          (draft) => {
            draft.messages = draft.messages.filter(
              (m) => m.role !== "thinking"
            );
          }
        )
      );

      console.error("AI message failed", err);
    }
  },
}),

    getAiMessages: builder.query<GetMessagesResponse, void>({
      query: () => ({
        url: "/ai-coach/messages",
        method: "GET",
      }),

      providesTags: ["AiMessages"],
    }),
  }),
});

export const {
  useSendAiMessageMutation,
  useGetAiMessagesQuery,
} = aiCoachApi;
