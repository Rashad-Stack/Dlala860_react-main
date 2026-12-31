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
import { useState } from "react";
import { Link} from "react-router";
import Icon from "../Icon";
import useModal from "../Modal/useModal";
import useLogin from "./hooks/use-login";
import { useGoogleLogin } from "@react-oauth/google";
import { useGoogleLoginMutation } from "@/store/api/auth.api";
import { toast } from "sonner";

export default function LoginForm() {
  const { open } = useModal();
  const { form, onSubmit } = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoginMutation, { isLoading: googleLoading }] =
    useGoogleLoginMutation();
  const login = useGoogleLogin({
  onSuccess: async (tokenResponse) => {
    try {

  const googleToken = tokenResponse.access_token;
  if (!googleToken) {
    toast.error("Google token not found");
    return;
  }

  const res = await googleLoginMutation({ googleToken }).unwrap();

  toast.success(res.message);

        window.location.href = "/dashboard/home";
      

} catch (error) {
  toast.error("Google login failed. Please try again.");
}
  },
  onError: () => toast.error("Google Sign-In Failed"),
});

  return (
    <section className="w-full">
      <h2 className="mb-4 px-10 text-center text-[20px] font-medium">
        Welcome Back! Log In to Your Study Hall
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Email Input */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="User Name or Email"
                    className="placeholder:text-foreground focus:border-border! h-12 rounded-[3px] border-[#E5E7EB] text-base! font-normal placeholder:text-base placeholder:font-normal focus:ring-0! focus:ring-offset-0!"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password Input */}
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
                      {...field}
                      className="placeholder:text-foreground focus:border-border! h-12 rounded-[3px] border-[#E5E7EB] text-base! font-normal placeholder:text-base placeholder:font-normal focus:ring-0! focus:ring-offset-0!"
                    />
                    <button
                      type="button"
                      className="text-muted-foreground absolute! top-[50%] right-3 -translate-y-1/2 transform"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <Icon src="/icons/eye.svg" className="size-5" />
                      ) : (
                        <Icon src="/icons/eye-off.svg" className="size-5" />
                      )}
                      <span className="sr-only">
                        {showPassword ? "Hide password" : "Show password"}
                      </span>
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Remember & Forgot Password */}
          <div className="flex items-center justify-between">
            <FormField
              control={form.control}
              name="rememberMe"
              render={({ field }) => (
                <FormItem className="flex items-center gap-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="text-sm font-normal">
                    Remember me
                  </FormLabel>
                </FormItem>
              )}
            />
            <Button
              variant={"link"}
              className="cursor-pointer text-sm font-normal"
              onClick={() =>
                open([
                  {
                    modalId: "modal",
                    openId: "forgot-password",
                  },
                ])
              }
            >
              Forgot password?
            </Button>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            className="h-12 w-full bg-[#1A1F36] text-xl font-medium hover:bg-[#1A1F36]"
            disabled={form.formState.isSubmitting || !form.formState.isDirty}
          >
            Log In
          </Button>
        </form>
      </Form>

      {/* Divider */}
      <div className="mt-4 flex flex-col gap-4">
        <div className="flex w-full items-center gap-2">
          <div className="h-px w-full bg-[#677079]" />
          <p className="text-sm font-normal text-black">Or</p>
          <div className="h-px w-full bg-[#677079]" />
        </div>

        {/* Custom Google Button */}
        <button
  onClick={() => login()}
  disabled={googleLoading}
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
          /> {/* Official-looking colored G logo */}
  Get Started Free
</button>

        {/* Signup Link */}
        <p className="text-sm font-normal text-[#5C6284]">
          Don't have an account?{" "}
          <Link
            to="/?modal=signup"
            className="cursor-pointer font-semibold text-[#3B4368]"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}