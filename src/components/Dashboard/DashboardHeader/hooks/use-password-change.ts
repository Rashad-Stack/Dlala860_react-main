import useModal from "@/components/Modal/useModal";
import { useChangePasswordMutation } from "@/store/api/auth.api";
import type { ErrorResponse } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters long"),
    confirmNewPassword: z
      .string()
      .min(6, "Confirm new password must be at least 6 characters long"),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword !== data.confirmNewPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords are not matched",
        path: ["confirmNewPassword"],
      });
    }
  });

export default function usePasswordChange() {
  const { close } = useModal();
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await changePassword(values).unwrap();
      toast.success(res?.message || "Password changed successfully!");
      form.reset();
      close(["setting-popover", "setting-tab"]);
    } catch (error) {
      console.error("Password change error:", error);
      const rtkError = error as { data: ErrorResponse };
      const errorMessage =
        rtkError.data?.message || "Failed to change password";
      toast.error(errorMessage);
    }
  }

  return { form, onSubmit, isLoading };
}
