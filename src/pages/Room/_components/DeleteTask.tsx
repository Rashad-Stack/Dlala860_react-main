import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useDeleteTaskMutation } from "@/store/api/room.api";
import { useParams } from "react-router";
import { toast } from "sonner";

export default function DeleteTask() {
  const [deleteTask] = useDeleteTaskMutation();
  const { id } = useParams();

  const handleDelete = async () => {
    const toastId = toast.loading("Deleting task...");
    try {
      if (!id) throw new Error("Room ID is missing.");
      await deleteTask({ taskId: id }).unwrap();
      toast.success("Task deleted!", { id: toastId });
      // console.log("Task deleted successfully");
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Error deleting task.", { id: toastId });
      console.error("Error deleting task:", error);
    }
  };

  return (
    <Button
      variant="link"
      className="text-muted-foreground"
      onClick={handleDelete}
    >
      <Icon
        src="/icons/task-delete.svg"
        className="dark:text-foreground size-4"
      />
    </Button>
  );
}
