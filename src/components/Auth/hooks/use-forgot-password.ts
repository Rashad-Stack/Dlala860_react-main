import useModal from "@/components/Modal/useModal";
import { useForgotPasswordMutation } from "@/store/api/auth.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  email: z.email({ message: "Please enter a valid email address." }),
});

export default function useForgotPassword() {
  const { close} = useModal();
  const [forgotPassword] = useForgotPasswordMutation();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Sending reset link...");
const url =import.meta.env.VITE_NODE_ENV==="dev"? import.meta.env.VITE_MAIN_URL_LOCAL : import.meta.env.VITE_MAIN_URL_LIVE
    try {
      await forgotPassword({ email: values.email, forgetPasswordRedirectUrl: url }).unwrap();
      toast.success("Reset link sent! Please check your email.", {
        id: toastId,
      });
      form.reset();
      close(["modal"])
    } catch (error) {
      const err = error as Error;
      console.error("Forgot Password Error:", err.message);
      toast.error(
        err.message || "Failed to send reset link. Please try again.",
      );
    } finally {
      toast.dismiss(toastId);
    }
  }

  return { form, onSubmit };
}
