import { baseApi } from ".";

export interface ContactRequest {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  status: string;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    message: string;
    createdAt: string;
    updatedAt: string;
  };
}


export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendContact: builder.mutation<ContactResponse, ContactRequest>({
      query: (body) => ({
        url: "/contact",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSendContactMutation } = contactApi;