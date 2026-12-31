import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSendContactMutation } from "@/store/api/contact.api";
import { toast } from "sonner"; // shadcn toast

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be less than 60 characters"),

  email: z.string().email("Please enter a valid email"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be less than 2000 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export default function useContact() {
  const [sendContact, { isLoading }] = useSendContactMutation();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const response = await sendContact(values).unwrap();

      // SUCCESS TOAST
      toast.success(response.message);

      form.reset();
    } catch (error: any) {
      const message =
        error?.data?.message || "Something went wrong. Please try again.";

      // ERROR TOAST
      toast.error(message);

      form.setError("root", { message });
    }
  };

  return {
    form,
    onSubmit,
    isLoading,
  };
}