import useModal from "@/components/Modal/useModal";
import { useResetPasswordMutation } from "@/store/api/auth.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters long"),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords are not matched",
        path: ["confirmPassword"],
      });
    }
  });

export default function useResetPassword() {
  const { close } = useModal();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [resetPassword] = useResetPasswordMutation();

  const navigate = useNavigate();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Sending reset link...");

    try {
      if (!token) {
        throw new Error("Invalid or missing token.");
      }
      await resetPassword({ token, password: values.password }).unwrap();
      toast.success("Reset link sent! Please check your email.", {
        id: toastId,
      });
      form.reset();
      close(["modal"]);
      navigate("/?modal=login");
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
