import useModal from "@/components/Modal/useModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const whoCanMessageOptions = ["Everyone", "People you follow", "No one"];
export const whoCanAddToGroupChatOptions = [
  "Everyone",
  "People you follow",
  "No one",
];

const formSchema = z.object({
  whoCanMessage: z.enum(whoCanMessageOptions, {
    error: "Who can message must be provided.",
  }),
  whoCanAddToGroupChat: z.enum(whoCanAddToGroupChatOptions, {
    error: "Who can add to group chat must be provided.",
  }),
});

export default function useMessaging() {
  const { close } = useModal();
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      whoCanMessage: "Everyone",
      whoCanAddToGroupChat: "Everyone",
    },
  });

  // 2. Define a submit handler.
  function onSubmit() {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values);
    const promise = new Promise((resolve) => setTimeout(resolve, 3000));
    toast.promise(promise, {
      loading: "Saving...",
      success: () => {
        close(["PrivacyTab", "popover"]);

        form.reset();
        return "Privacy settings updated!";
      },
      error: "Something went wrong.",
    });
  }

  return { form, onSubmit };
}
