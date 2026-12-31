import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useJoinMutation } from "@/store/api/room.api";
import type { TRoom } from "@/types";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

type JoinButtonProps = {
  room: TRoom;
  buttonText?: string;
  buttonStyle?: string;
};

export default function JoinButton({
  room,
  buttonText = "",
  buttonStyle = "",
}: JoinButtonProps) {
  const [join, { isLoading }] = useJoinMutation();
  const navigate = useNavigate();
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = async () => {
    if (isJoining) return;

    setIsJoining(true);
    const toastId = toast.loading("Joining room...");

    try {
      if (!room.id) throw new Error("Room ID is missing");

      await join({ roomId: room.id }).unwrap();
      toast.success("Successfully joined the room!", { id: toastId });
      navigate(
        room.roomType === "SOLO_STUDY"
          ? `/dashboard/rooms/solo/${room.id}`
          : `/dashboard/rooms/${room.id}`,
      );
    } catch (error: unknown) {
      console.error("Failed to join the room:", error);

      const err = error as { status?: number; data?: { message?: string } };

      if (err.status === 400 && err.data?.message?.includes("already")) {
        toast.success("You're already in this room!", { id: toastId });
        navigate(
          room.roomType === "SOLO_STUDY"
            ? `/dashboard/rooms/solo/${room.id}`
            : `/dashboard/rooms/${room.id}`,
        );
      } else {
        toast.error(err.data?.message || "Failed to join the room.", {
          id: toastId,
        });
      }
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <Button
      size="sm"
      className={`dark:bg-input w-full dark:text-white ${buttonStyle}`}
      onClick={handleJoin}
      disabled={isLoading || isJoining}
    >
      {buttonText ? (
        <>{buttonText}</>
      ) : (
        <>
          <Icon src="/icons/add.svg" />
          <span>Join Now</span>
        </>
      )}
    </Button>
  );
}
