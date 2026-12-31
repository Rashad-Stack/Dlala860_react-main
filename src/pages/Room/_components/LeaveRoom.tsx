import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useLeaveRoom } from "./use-leave";

export default function LeaveRoom() {
  const { handleLeaveRoom, disableBlocking, isLoading } = useLeaveRoom();

  const onClick = async () => {
    disableBlocking(); // Disable navigation blocking
    await handleLeaveRoom();
  };

  return (
    <Button
      className="h-12 rounded-xl text-xl font-bold"
      variant={"destructive"}
      onClick={onClick}
      disabled={isLoading}
    >
      <Icon src="/icons/leave.svg" className="size-8" />
      <span>Leave Room</span>
    </Button>
  );
}
