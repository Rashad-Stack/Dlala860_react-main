// src/hooks/useLeaveRoom.ts - Custom hook for leaving room
import { useCallback } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useLeaveMutation } from "@/store/api/room.api";
import {
  leaveRoomStart,
  leaveRoomSuccess,
  setShouldBlockNavigation,
  setShowLeaveConfirmDialog,
} from "@/store/slices/room.slice";
import { accumulateFinalTime } from "@/store/slices/focus.slice";
import { convertSecondsToTime } from "@/utils/timeConverter";

export const useLeaveRoom = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [leaveAPI, { isLoading }] = useLeaveMutation();

  const { currentCall, currentRoomId, hasLeft } = useAppSelector(
    (state) => state.room,
  );
  const { totalFocusSeconds, currentSessionSeconds, isBreak } = useAppSelector(
    (state) => state.focus,
  );
  const handleLeaveRoom = useCallback(async () => {
    if (hasLeft || !currentCall || !currentRoomId) {
      console.warn("Cannot leave: already left or no active call");
      return;
    }

    const toastId = toast.loading("Leaving room...");

    try {
      const sessionTotal = totalFocusSeconds + (isBreak ? 0 : currentSessionSeconds);
      const focusMinutes = Math.floor(sessionTotal / 60);

      console.log("LEAVE ROOM - SESSION STATE:", {
        room: { currentRoomId, hasLeft, currentCall: !!currentCall },
        focus: { totalFocusSeconds, currentSessionSeconds, isBreak }
      });
      console.log("Total Final Focus Time (formatted):", convertSecondsToTime(sessionTotal));
      console.log(`Saving ${focusMinutes} minutes to Database...`);

      dispatch(accumulateFinalTime());
      dispatch(leaveRoomStart());

      await currentCall.leave();
      await leaveAPI({ roomId: currentRoomId, focusMinutes }).unwrap();
      
      dispatch(leaveRoomSuccess());

      toast.success("You have left the room.", { id: toastId });
      navigate("/dashboard/rooms");
    } catch (error) {
      console.error("Error leaving room:", error);
      toast.error("Failed to leave the room. Please try again.", {
        id: toastId,
      });
    }
  }, [currentCall, currentRoomId, hasLeft, dispatch, leaveAPI, navigate, totalFocusSeconds, isBreak, currentSessionSeconds]);

  const showLeaveConfirm = useCallback(() => {
    dispatch(setShowLeaveConfirmDialog(true));
  }, [dispatch]);

  const hideLeaveConfirm = useCallback(() => {
    dispatch(setShowLeaveConfirmDialog(false));
  }, [dispatch]);

  const disableBlocking = useCallback(() => {
    dispatch(setShouldBlockNavigation(false));
  }, [dispatch]);

  // use leave room returns
  return {
    handleLeaveRoom,
    showLeaveConfirm,
    hideLeaveConfirm,
    disableBlocking,
    isLoading,
  };
};
