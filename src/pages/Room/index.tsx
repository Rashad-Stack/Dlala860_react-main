import { useAppSelector } from "@/hooks";
import { store } from "@/store";
import { setShowLeaveConfirmDialog } from "@/store/slices/room.slice";
import {
  StreamCall,
  StreamTheme,
  useStreamVideoClient,
} from "@stream-io/video-react-sdk";
import { useEffect } from "react";
import { useBlocker, useParams } from "react-router";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import { LeaveConfirmationDialog } from "./_components/LeaveConfirmationDialog";
import Loading from "./_components/Loading";
import Participants from "./_components/Participants";
import { useLeaveRoom } from "./_components/use-leave";
import { useRoomSetup } from "./_components/use-room-setup";
import useModal from "@/components/Modal/useModal";
import ParticipantFullScreen from "./_components/ParticipantFullScreen";
import { useAppDispatch } from "@/store/hooks";
import { startSession, stopSession } from "@/store/slices/focus.slice";

export default function RoomPage() {
  const { Modal } = useModal();
  const { id } = useParams();
  const client = useStreamVideoClient();

  // Setup room with Redux
  const { currentCall } = useRoomSetup(id);

  // Leave room logic
  const { handleLeaveRoom, hideLeaveConfirm } = useLeaveRoom();

  // Get state from Redux
  const { isLoading, showLeaveConfirmDialog, shouldBlockNavigation } =
    useAppSelector((state) => state.room);

  // Block navigation with confirmation
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      shouldBlockNavigation &&
      currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      // Show confirmation dialog from Redux
      store.dispatch(setShowLeaveConfirmDialog(true));
    }
  }, [blocker.state]);

  const handleConfirmLeave = async () => {
    await handleLeaveRoom();
    blocker.proceed?.();
  };

  const handleCancelLeave = () => {
    hideLeaveConfirm();
    blocker.reset?.();
  };

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (currentCall && !isLoading) {
      dispatch(stopSession());
      dispatch(startSession());
    }
  }, [currentCall, isLoading, dispatch]);

  if (!client) return <Loading />;
  if (isLoading) return <Loading />;
  if (!currentCall) return <Loading />;

  return (
    <StreamCall call={currentCall}>
      <StreamTheme>
        <LeaveConfirmationDialog
          open={showLeaveConfirmDialog}
          onConfirm={handleConfirmLeave}
          onCancel={handleCancelLeave}
        />

        <main className="space-y-6 ">
          <Header />
          <Participants />
          <Footer />
        </main>

        <Modal modalId="modal" openId="participant-full-screen" className="max-w-4xl border-none bg-transparent shadow-none">
          <ParticipantFullScreen />
        </Modal>
      </StreamTheme>
    </StreamCall>
  );
}
