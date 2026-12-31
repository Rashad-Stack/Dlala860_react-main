import { config } from "@/config";
import { useGetMeQuery, useStreamTokenQuery } from "@/store/api/auth.api";
import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk";
import React, { useEffect, useState } from "react";
import LoadingAnimation from "@/components/Shared/LoadingAnimation";

export default function Provider({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useGetMeQuery();
  const { data: token } = useStreamTokenQuery();

  const [videoClient, setVideoClient] = useState<StreamVideoClient>();

  useEffect(() => {
    if (isLoading || !user || !token) return;

    // Use getOrCreateInstance to prevent duplicate client creation
    const client = StreamVideoClient.getOrCreateInstance({
      apiKey: config.streamIoApiKey,
      user: {
        id: user.id,
        name: user?.username||user?.name,
        image: user?.avatarUrl
          ? user.avatarUrl
          : `https://getstream.io/random_svg/?id=${user.id}&name=${user.name || user.id}`,
      },
      token,
    });

    setVideoClient(client);

    // Cleanup: disconnect client when component unmounts
    return () => {
      client.disconnectUser().catch(console.error);
      setVideoClient(undefined);
    };
  }, [isLoading, user, token]);

  if (!videoClient) return <LoadingAnimation />;

  return <StreamVideo client={videoClient}>{children}</StreamVideo>;
}
