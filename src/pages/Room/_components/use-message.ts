import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  text: z
    .union([
      z.string().min(1, { message: "Message cannot be empty." }),
      z.instanceof(File, { message: "Invalid file." }),
      z
        .array(z.instanceof(File))
        .min(1, { message: "At least one file required." }),
    ])
    .refine(
      (value) => {
        if (typeof value === "string") return value.trim().length > 0;
        if (value instanceof File) return value.size > 0;
        if (Array.isArray(value))
          return value.length > 0 && value.every((file) => file.size > 0);
        return false;
      },
      { message: "Message or file is required." },
    ),
});

export default function useMessage() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit() {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values);
  }

  return { form, onSubmit };
}
