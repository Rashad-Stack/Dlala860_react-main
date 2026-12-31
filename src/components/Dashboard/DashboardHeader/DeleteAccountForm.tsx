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
import { useState } from "react";
import useDeleteAccount from "./hooks/use-delete-account";

export default function DeleteAccountForm({
  setIsDeleted,
}: {
  setIsDeleted: (value: boolean) => void;
}) {
  const { form, onSubmit } = useDeleteAccount();
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="dark:bg-input rounded-xl bg-[#F4F5F7] py-6">
      <p className="text-center text-lg font-medium">
        Enter your password to continue
      </p>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mx-auto mt-6 max-w-[70%] space-y-4"
        >
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="********"
                      className="placeholder:text-foreground focus:!border-border h-10 rounded-full border-none bg-[#DDE1E5] px-4 !text-sm font-normal placeholder:text-base placeholder:font-normal focus:!ring-0 focus:!ring-offset-0 dark:bg-[#5c6284]/30"
                      {...field}
                    />
                    <Button
                      type="button"
                      className="text-foreground !absolute top-[50%] right-0.5 -translate-y-1/2 transform"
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
                        {showPassword ? "Show password" : "Hide password"}
                      </span>
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button
              type="submit"
              variant={"destructive"}
              className="rounded-full px-10"
            >
              Confirm Deletion
            </Button>
            <Button
              onClick={() => {
                setIsDeleted(false);
              }}
              className="rounded-full px-10"
            >
              Cancel Deletion
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
