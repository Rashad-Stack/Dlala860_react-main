import useModal from "@/components/Modal/useModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const activeAudioSource = ["Microphone", "System", "None"];
export const mic = ["Device microphone", "None"];

const formSchema = z.object({
  activeAudioSource: z.enum(activeAudioSource, {
    error: "Active audio source must be provided.",
  }),
  mic: z.enum(mic, {
    error: "Mic must be provided.",
  }),
});

export default function useAudio() {
  const { close } = useModal();
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      activeAudioSource: "Microphone",
      mic: "Device microphone",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
    const promise = new Promise((resolve) => setTimeout(resolve, 3000));
    toast.promise(promise, {
      loading: "Saving...",
      success: () => {
        close(["SettingsTab", "popover"]);
        form.reset();
        return "Audio settings updated!";
      },
      error: "Something went wrong.",
    });
  }

  return { form, onSubmit };
}
