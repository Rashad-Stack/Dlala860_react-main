// src/hooks/useRoomSetup.ts - Custom hook for GetStream setup

import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { store } from "@/store";
import { useLeaveMutation } from "@/store/api/room.api";
import {
  joinRoomFailure,
  joinRoomStart,
  joinRoomSuccess,
  leaveRoomStart,
  leaveRoomSuccess,
} from "@/store/slices/room.slice";
import { useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect } from "react";

export const useRoomSetup = (roomId: string | undefined) => {
  const dispatch = useAppDispatch();
  const client = useStreamVideoClient();



  const [leaveAPI] = useLeaveMutation();

  const { currentCall, hasLeft, shouldBlockNavigation } = useAppSelector(
    (state) => state.room,
  );

  useEffect(() => {
    if (!client || !roomId) return;

    let cancelled = false;

    const initCall = async () => {
      dispatch(joinRoomStart(roomId));

      try {
        const newCall = client.call("default", roomId);

        await newCall.getOrCreate({
          data: {
            starts_at: new Date().toISOString(),
          },
        });

        if (cancelled) return;

        await newCall.join({ create: false });

        try {
          await newCall.camera.disable();
          await newCall.microphone.disable();
        } catch (error) {
          console.error("Could not disable devices", error);
        }

        if (cancelled) return;

        // Listen to call.leave event to sync with backend
        const handleCallLeft = async () => {
          const state = store.getState();
          if (!state.room.hasLeft) {
            dispatch(leaveRoomStart());
            try {
              await leaveAPI({ roomId, focusMinutes: 0 }).unwrap();
              dispatch(leaveRoomSuccess());
            } catch (error) {
              console.error("Failed to call backend leave API:", error);
            }
          }
        };

        // Subscribe to call ended event
        newCall.on("call.ended", handleCallLeft);

        dispatch(joinRoomSuccess(newCall));
      } catch (error) {
        console.error("Error initializing call:", error);
        dispatch(
          joinRoomFailure(
            error instanceof Error ? error.message : "Failed to join call",
          ),
        );
      }
    };

    initCall();

    // Handle tab/window close confirmation
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const state = store.getState();
      if (state.room.shouldBlockNavigation && !state.room.hasLeft) {
        e.preventDefault();
        e.returnValue = "";
        return "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      cancelled = true;
      window.removeEventListener("beforeunload", handleBeforeUnload);

      // Only leave if we haven't already left
      const state = store.getState();
      if (!state.room.hasLeft && state.room.currentCall && roomId) {
        dispatch(leaveRoomStart());
        state.room.currentCall.leave().catch(console.error);
        leaveAPI({ roomId, focusMinutes: 0 }).catch(console.error);
        dispatch(leaveRoomSuccess());
      }
    };
  }, [client, roomId, dispatch, leaveAPI]);

  return { currentCall, hasLeft, shouldBlockNavigation };
};
