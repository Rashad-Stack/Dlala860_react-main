import { useState } from "react";

import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useResetPassword from "./use-reset-password";

export default function ResetPassword() {
  const { form, onSubmit } = useResetPassword();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full min-w-sm space-y-4"
        >
          <h2 className="px-10 text-center text-base font-medium md:px-1">
            Reset Your Password
          </h2>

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
                      className="placeholder:text-foreground focus:!border-border h-12 rounded-[3px] border-[#E5E7EB] !text-base font-normal placeholder:text-base placeholder:font-normal focus:!ring-0 focus:!ring-offset-0"
                    />
                    <Button
                      type="button"
                      className="text-muted-foreground !absolute top-[50%] right-0.5 -translate-y-1/2 transform"
                      variant="ghost"
                      size="icon"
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
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
                      {...field}
                      className="placeholder:text-foreground focus:!border-border h-12 rounded-[3px] border-[#E5E7EB] !text-base font-normal placeholder:text-base placeholder:font-normal focus:!ring-0 focus:!ring-offset-0"
                    />
                    <Button
                      type="button"
                      className="text-muted-foreground !absolute top-[50%] right-0.5 -translate-y-1/2 transform"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <Icon src="/icons/eye.svg" className="size-5" />
                      ) : (
                        <Icon src="/icons/eye-off.svg" className="size-5" />
                      )}
                      <span className="sr-only">
                        {showConfirmPassword
                          ? "Hide password"
                          : "Show password"}
                      </span>
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="h-12 w-full !bg-[#1A1F36] text-xl font-medium"
          >
            Reset Password
          </Button>
        </form>
      </Form>
    </>
  );
}
