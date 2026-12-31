import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useDeleteRoomMutation } from "@/store/api/rooms.api";
import { toast } from "sonner";

interface DeleteRoomProps {
  roomId: string;
}

export default function DeleteRoom({ roomId }: DeleteRoomProps) {
  const [deleteRoom, { isLoading }] = useDeleteRoomMutation();

  const handleDeleteRoom = async () => {
    const toastId = toast.loading("Deleting room...");
    try {
      if (!roomId) throw new Error("Invalid room ID.");

      await deleteRoom({ id: roomId }).unwrap();
      toast.success("Room deleted successfully!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      console.error("Failed to delete room:", err);
      toast.error(err.message || "Failed to delete room.", { id: toastId });
    }
  };

  return (
    <Button variant={"ghost"} onClick={handleDeleteRoom} disabled={isLoading}>
      <Icon src="/icons/delete.svg" className="size-6 text-[#FF0000]" />
    </Button>
  );
}
