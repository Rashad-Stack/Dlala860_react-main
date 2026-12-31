// src/components/Auth/UpdatePasswordForm.tsx

import { useState, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Button } from "../ui/button";
import { Eye, EyeOff } from "lucide-react";
import Icon from "../Icon";
import { toast } from "sonner";
import { useResetPasswordMutation } from "@/store/api/auth.api";
import useModal from "@/components/Modal/useModal";
import { useSearchParams } from "react-router";

interface PasswordFormData {
  newPassword: string;
  confirmPassword: string;
}

export default function UpdatePasswordForm() {
  const { close } = useModal();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<PasswordFormData>({
    mode: "onChange",
  });

  const newPassword = watch("newPassword");

  //  If token missing → show error & close modal
  useEffect(() => {
    if (!token) {
      toast.error("Invalid or expired reset link.");
      close(["modal"]);
    }
  }, [token, close]);

  const onSubmit: SubmitHandler<PasswordFormData> = async (data) => {

    if (!token) {
      toast.error("Reset token is missing.");
      return;
    }

    const toastId = toast.loading("Updating password...");

    try {
      await resetPassword({
        token,
        password: data.newPassword,
      }).unwrap();

      toast.success("Password updated successfully!", {
        id: toastId,
      });

      reset();
      close(["modal"]);
    } catch (error: any) {
      toast.error(
        error?.message || "Failed to update password. Please try again.",
        { id: toastId }
      );
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-center mb-2">
        Update Password
      </h2>

      <p className="text-center text-sm text-stone-500 mb-8">
        Choose a strong password for your account
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* New Password */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            New Password
          </label>

          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              autoComplete="new-password"
              {...register("newPassword", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                  message:
                    "Must contain uppercase, lowercase & number",
                },
              })}
              className={`w-full px-4 py-2.5 rounded-md border pr-10 ${
                errors.newPassword
                  ? "border-red-500"
                  : "border-stone-300"
              }`}
              placeholder="••••••••"
            />

            <button
              type="button"
              onClick={() =>
                setShowNewPassword((prev) => !prev)
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              {showNewPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>

          {errors.newPassword && (
            <p className="mt-1.5 text-sm text-red-600">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Confirm New Password
          </label>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === newPassword ||
                  "Passwords don't match",
              })}
              className={`w-full px-4 py-2.5 rounded-md border pr-10 ${
                errors.confirmPassword
                  ? "border-red-500"
                  : "border-stone-300"
              }`}
              placeholder="••••••••"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword((prev) => !prev)
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              {showConfirmPassword ? (
                <Icon
                  src="/icons/eye-off.svg"
                  className="h-5 w-5"
                />
              ) : (
                <Icon
                  src="/icons/eye.svg"
                  className="h-5 w-5"
                />
              )}
            </button>
          </div>

          {errors.confirmPassword && (
            <p className="mt-1.5 text-sm text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </div>
  );
}