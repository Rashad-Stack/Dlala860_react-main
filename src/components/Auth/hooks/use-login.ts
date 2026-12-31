import useModal from "@/components/Modal/useModal";
import { transformErrorResponse } from "@/lib/utils";
import { useAppDispatch } from "@/hooks";
import { useLoginMutation } from "@/store/api/auth.api";
import { login as loginAction } from "@/store/slices/auth.slice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  email: z.string().min(1, "Username or email is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  rememberMe: z.boolean().optional(),
});

export default function useLogin() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { close } = useModal();
  const [login] = useLoginMutation();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Logging in...");
    try {
      const response = await login({
        email: values.email,
        password: values.password,
      }).unwrap();

      // Explicitly sync token to Redux state as a primary mechanism
      if (response.data?.token) {
        dispatch(loginAction({ token: response.data.token }));
      }

      toast.success(response.message || "Logged in successfully", {
        id: toastId,
      });
      close(["login", "auth"]);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        transformErrorResponse(
          error,
          "Login failed. Please check your credentials and try again.",
        ),
        { id: toastId },
      );

      console.error("Login failed:", error);
    } finally {
      // toast.dismiss(toastId);
    }
  }

  return { form, onSubmit };
}
