import { useAddGoalMutation } from "@/store/api/room.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  goalName: z.string().min(2, {
    message: "Goal must be at least 2 characters.",
  }),
  topicName: z.string().min(2, {
    message: "Topic must be at least 2 characters.",
  }),
  categoryName: z.string().min(2, {
    message: "Category must be at least 2 characters.",
  }),
  targetSession: z.string().optional(),
  completed: z.boolean().optional(),
});

export default function useAddGoal() {
  const [addGoal] = useAddGoalMutation();
  const { id } = useParams<{ id: string }>();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      goalName: "",
      topicName: "",
      categoryName: "",
      targetSession: "",
      completed: false,
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Adding goal...");

    try {
      if (!id) throw new Error("Room ID is missing.");

      await addGoal({
        roomId: id,
        title: values.goalName,
        topic: values.topicName,
        category: values.categoryName,
        targetSessions: values.targetSession
          ? parseInt(values.targetSession, 10)
          : 0,
        targetMinutes: 0, // You can extend the form to include this field
        dueAt: new Date().toISOString(), // You can extend the form to include this field
        description: "", // You can extend the form to include this field
      }).unwrap();

      toast.success("Goal added successfully!", { id: toastId });
      form.reset();
    } catch (error) {
      const err = error as Error;
      console.error("Error adding goal:", err);
      toast.error(err.message || "Failed to add goal.", { id: toastId });
    }
  }

  return { form, onSubmit };
}
