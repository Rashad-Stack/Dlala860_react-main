import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "../ui/input";
import useForgotPassword from "./hooks/use-forgot-password";

export default function ForgotPassword() {
  const { form, onSubmit } = useForgotPassword();

  return (
    <Form {...form}>
      <h2 className="mb-4 px-10 text-center text-base font-medium">
        Welcome Back! Log In to Your Study Hall
      </h2>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Email"
                  className="placeholder:text-foreground focus:border-border! h-12 rounded-[3px] border-[#E5E7EB] text-base! font-normal placeholder:text-base placeholder:font-normal focus:ring-0! focus:ring-offset-0!"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full"
          disabled={form.formState.isSubmitting || !form.formState.isValid}
        >
          Send Reset Link
        </Button>
      </form>
    </Form>
  );
}
