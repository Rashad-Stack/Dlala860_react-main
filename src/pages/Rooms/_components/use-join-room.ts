import useModal from "@/components/Modal/useModal";
import { useJoinMutation } from "@/store/api/room.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  codeLink: z
    .string()
    .min(1, {
      message: "Code or link must be provided.",
    })
    .refine(
      (value) => {
        // Check if it's a valid URL or a valid room ID
        try {
          const url = new URL(value);
          // Check if URL contains /rooms/ or /room/ path
          return (
            url.pathname.includes("/rooms/") || url.pathname.includes("/room/")
          );
        } catch {
          // If not a URL, check if it's a valid room ID (alphanumeric, dashes, underscores)
          return /^[a-zA-Z0-9_-]+$/.test(value);
        }
      },
      {
        message: "Please enter a valid room URL or room ID",
      },
    ),
});

export default function useJoinRoom() {
  const navigate = useNavigate();
  const [join, { isLoading }] = useJoinMutation();
  const { close } = useModal();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      codeLink: "",
    },
  });

  // Helper function to extract room ID from URL or return the ID directly
  const extractRoomId = (input: string): string => {
    try {
      const url = new URL(input);
      // Extract ID from URL like: https://example.com/dashboard/rooms/abc123
      const matches = url.pathname.match(/\/rooms?\/([^/]+)/);
      return matches ? matches[1] : input;
    } catch {
      // Not a URL, return as is (it's a room ID)
      return input.trim();
    }
  };

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Joining room...");

    try {
      const roomId = extractRoomId(values.codeLink);

      await join({ roomId }).unwrap();

      toast.success("Successfully joined the room!", { id: toastId });
      close(["modal"]); // Close the modal if it's open
      navigate(`/dashboard/rooms/${roomId}`);
      form.reset();
    } catch (error: unknown) {
      console.error("Failed to join the room:", error);

      const err = error as { status?: number; data?: { message?: string } };

      if (err.status === 400 && err.data?.message?.includes("already")) {
        toast.success("You're already in this room!", { id: toastId });
        const roomId = extractRoomId(values.codeLink);
        close(["modal"]);
        navigate(`/dashboard/rooms/${roomId}`);
      } else {
        toast.error(err.data?.message || "Failed to join the room.", {
          id: toastId,
        });
      }
    }
  }

  return { form, onSubmit, isLoading };
}
