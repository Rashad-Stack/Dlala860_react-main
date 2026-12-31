import { useTaskMutation } from "@/store/api/room.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  title: z.string().min(2, {
    message: "Task must be at least 2 characters.",
  }),
});

export default function useAddTask() {
  const [addTask] = useTaskMutation();
  const { id } = useParams();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Adding task...");
    try {
      if (!id) throw new Error("Room ID is missing.");

      await addTask({
        roomId: id,
        ...values,
      }).unwrap();
      toast.success("Task added!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Error adding task.", { id: toastId });
      console.error("Error adding task:", error);
    }
  }

  return { form, onSubmit };
}
