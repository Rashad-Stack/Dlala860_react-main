import { Checkbox } from "@/components/ui/checkbox";
import {
  useCompletedMutation,
  useInCompleteMutation,
} from "@/store/api/room.api";
import { toast } from "sonner";

export default function CompleteTask({
  checked,
  taskId,
}: {
  checked: boolean;
  taskId: string;
}) {
  const [completeTask] = useCompletedMutation();
  const [inCompleteTask] = useInCompleteMutation();

  const handleComplete = async (isCompleted: boolean) => {
    const toastId = toast.loading("Completing task...");
    try {
      if (!taskId) throw new Error("Task ID is missing.");

      if (!isCompleted) {
        await inCompleteTask({ taskId }).unwrap();
        toast.warning("Task incomplete", { id: toastId });
      } else {
        await completeTask({ taskId }).unwrap();
        toast.success("Task completed!", { id: toastId });
      }
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Error completing task.", { id: toastId });
      console.error("Error completing task:", error);
    }
  };

  return (
    <Checkbox
      className="border-border data-[state=checked]:border-none data-[state=checked]:!bg-[#008000]"
      checked={checked}
      onCheckedChange={(set) => handleComplete(!!set)}
    />
  );
}
