import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useAddGoal from "./use-add-goal";

export default function AddGoalForm() {
  const { form, onSubmit } = useAddGoal();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-6 rounded-xl bg-[#F4F5F7] dark:bg-input p-5"
      >
        <FormField
          control={form.control}
          name="goalName"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Write goal name..."
                  className="h-10 rounded-full border-none bg-[#FFFFFF] dark:bg-card shadow-none"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="topicName"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Write topic name..."
                  className="h-10 rounded-full border-none bg-[#FFFFFF] dark:bg-card shadow-none"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryName"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Write category name..."
                  className="h-10 rounded-full border-none bg-[#FFFFFF] dark:bg-card shadow-none"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="targetSession"
          render={({ field }) => (
            <FormItem className="flex flex-1">
              <FormLabel className="text-muted-foreground dark:text-foreground flex-1 text-sm font-bold">
                Targeted Session
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Ex: 5"
                  className="h-10 flex-1 rounded-full border-none bg-[#FFFFFF] dark:bg-card shadow-none"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full rounded-full !bg-[#008000]"
          disabled={form.formState.isSubmitting || !form.formState.isValid}
        >
          Add Goal
        </Button>
      </form>
    </Form>
  );
}
