import { store } from "@/store";
import { authApi } from "@/store/api/auth.api";
import { StreamVideoClient, type User } from "@stream-io/video-react-sdk";
import { config } from "./env";

export const createStreamClient = async () => {
  const apiKey = config.streamIoApiKey;
  const token = store.getState().auth.token;

  if (!token) {
    throw new Error("User not authenticated");
  }

  // Get current user from RTK Query
  const result = await store
    .dispatch(authApi.endpoints.getMe.initiate())
    .unwrap();

  const authUser = result;

  // Get GetStream token from backend
  const response = await fetch(`${config.apiUrl}/api/v1/stream/token`, {
    credentials: "include",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const { data } = await response.json();

  const user: User = {
    id: authUser.id,
    name: authUser.name,
    image:
      authUser.avatarUrl ||
      `https://getstream.io/random_svg/?id=${authUser.id}&name=${authUser.name}`,
  };

  const client = new StreamVideoClient({
    apiKey,
    user,
    token: data.token, // This is the GetStream token
  });

  return client;
};

// Don't export a default client, create it when needed
