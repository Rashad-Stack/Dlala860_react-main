import { useState } from "react";
import { Link} from "react-router";
import { useGoogleLogin } from "@react-oauth/google";
import { toast } from "sonner";

import Icon from "../Icon";
import useSignup from "./hooks/use-signup";
import { useGoogleLoginMutation } from "@/store/api/auth.api";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export default function SignUpForm() {
  const { form, onSubmit } = useSignup();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [googleLoginMutation, { isLoading: googleLoading }] =
    useGoogleLoginMutation();

  const isTermsAccepted = form.watch("termAndCondition");
  const isSubmitDisabled =
    !isTermsAccepted || !form.formState.isValid || form.formState.isSubmitting;

  // --- Google login handler using modern useGoogleLogin ---
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      if (!isTermsAccepted) {
        toast.error("You must accept Terms and Privacy Policy to continue");
        return;
      }

      try {
        const googleToken = tokenResponse.access_token;
        if (!googleToken) {
          toast.error("Google token not received");
          return;
        }

        const res = await googleLoginMutation({ googleToken }).unwrap();
        toast.success(res.message);
        window.location.href = "/dashboard/home";
      } catch (error: any) {
        toast.error(error?.data?.message || "Google login failed");
      }
    },
    onError: () => toast.error("Google Sign-In Failed"),
  });

  return (
    <>
      <h2 className="px-10 text-center text-[20px] font-medium md:px-1">
        Join The Virtual Study Hall – Start Studying Smarter
      </h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
          {/* Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Name"
                    className="h-12 rounded-[3px] border-[#E5E7EB] text-base"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Username */}
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="User Name"
                    className="h-12 rounded-[3px] border-[#E5E7EB] text-base"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Email"
                    className="h-12 rounded-[3px] border-[#E5E7EB] text-base"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="h-12 rounded-[3px] border-[#E5E7EB] text-base"
                      {...field}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      <Icon
                        src={
                          showPassword ? "/icons/eye.svg" : "/icons/eye-off.svg"
                        }
                        className="size-5"
                      />
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      className="h-12 rounded-[3px] border-[#E5E7EB] text-base"
                      {...field}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2"
                      onClick={() =>
                        setShowConfirmPassword((prev) => !prev)
                      }
                    >
                      <Icon
                        src={
                          showConfirmPassword
                            ? "/icons/eye.svg"
                            : "/icons/eye-off.svg"
                        }
                        className="size-5"
                      />
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Terms */}
          <FormField
            control={form.control}
            name="termAndCondition"
            render={({ field }) => (
              <FormItem className="flex items-center gap-2">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-normal">
                  <p>
                    I agree to the{" "}
                    <span className="cursor-pointer underline">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="cursor-pointer underline">Privacy Policy</span>
                  </p>
                </FormLabel>
              </FormItem>
            )}
          />

          {/* Submit */}
          <Button
            type="submit"
            disabled={isSubmitDisabled}
            className="h-12 w-full bg-[#1A1F36] text-xl font-medium"
          >
            Get Started Free
          </Button>
        </form>
      </Form>

      {/* Divider */}
      <div className="flex flex-col gap-4 mt-4">
        <div className="flex w-full items-center gap-2">
          <div className="h-[1px] w-full bg-[#677079]" />
          <p className="text-sm">Or</p>
          <div className="h-[1px] w-full bg-[#677079]" />
        </div>

        {/* Custom Google Button */}
        <button
          onClick={() => login()}
          disabled={!isTermsAccepted || googleLoading}
          className={`
            border-landing-icon-background flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 py-2 md:py-2.5 hover:border-blue-400
            transition-all duration-200
            disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none
          `}
        >
          <img
            src="/svgs/googleicon.svg"
            alt="Google icon"
            className="size-6"
          />
          Get Started Free
        </button>

        <p className="text-sm text-[#5C6284]">
          Already have an account?{" "}
          <Link to="/?modal=login" className="font-semibold text-[#3B4368]">
            Login
          </Link>
        </p>
      </div>
    </>
  );
}