import useModal from "@/components/Modal/useModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  password: z.string().min(6, "Password is not valid"),
});

export default function useDeleteAccount() {
  const { close } = useModal();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit() {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values);

    // Wait for some time before resolving the promise
    const promise = new Promise((resolve) => setTimeout(resolve, 1500));
    toast.promise(promise, {
      loading: "Account Deleting...",
      success: () => {
        // form.reset();
        close(["setting-popover", "setting-tab"]);
        return "Account deleted successfully!";
      },
      error: (err) => err?.message || "There was an error.",
    });
  }

  return { form, onSubmit };
}
