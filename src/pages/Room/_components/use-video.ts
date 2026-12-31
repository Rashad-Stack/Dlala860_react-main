import useModal from "@/components/Modal/useModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const numberOfPersonsPerPage = ["5", "10", "20", "50", "100"];
export const preferredRegulations = ["Low", "Medium", "High"];
export const activeVideoSource = ["Camera", "Screen", "None"];

const formSchema = z.object({
  numberOfPersonsPerPage: z.enum(numberOfPersonsPerPage, {
    error: "Number of persons per page must be provided.",
  }),
  preferredRegulations: z.enum(preferredRegulations, {
    error: "Preferred regulations must be provided.",
  }),
  activeVideoSource: z.enum(activeVideoSource, {
    error: "Active video source must be provided.",
  }),
});

export default function useVideo() {
  const { close } = useModal();
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numberOfPersonsPerPage: "10",
      preferredRegulations: "Medium",
      activeVideoSource: "Camera",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit() {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values);
    const promise = new Promise((resolve) => setTimeout(resolve, 3000));
    toast.promise(promise, {
      loading: "Saving...",
      success: () => {
        close(["SettingsTab", "popover"]);
        form.reset();
        return "Video settings updated!";
      },
      error: "Something went wrong.",
    });
  }

  return { form, onSubmit };
}
