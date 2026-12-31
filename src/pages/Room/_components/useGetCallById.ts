import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";

export function useGetCallById(id: string | string[]) {
  const [calls, setCalls] = useState<Call>();
  const [isCallLoading, setIsCallLoading] = useState(true);

  const client = useStreamVideoClient();

  useEffect(() => {
    if (!client) return;

    let cancelled = false;

    const loadCall = async () => {
      try {
        // Create or get the call
        const call = client.call("default", id as string);

        // Get or create the call - this ensures it exists
        await call.getOrCreate({
          data: {
            starts_at: new Date().toISOString(),
          },
        });

        if (cancelled) return;

        setCalls(call);

        // Join the call to see remote participants
        await call.join();

        if (cancelled) return;

        setIsCallLoading(false);
      } catch (error) {
        console.error("Error loading call:", error);
        if (!cancelled) {
          setIsCallLoading(false);
        }
      }
    };

    loadCall();

    // Cleanup: leave call when component unmounts
    return () => {
      cancelled = true;
      if (calls) {
        calls.leave().catch(console.error);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, id]); // Removed 'calls' from dependencies

  return { calls, isCallLoading };
}
