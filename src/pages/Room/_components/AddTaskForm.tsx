import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useAddTask from "./use-add-task";

export default function AddTaskForm() {
  const { form, onSubmit } = useAddTask();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full gap-4"
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Write task name here..."
                  className="bg-background dark:bg-input h-10 rounded-full border-none shadow-none"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" className="size-9 rounded-full bg-[#45A1E8]">
          <Icon src="/icons/plus.svg" className="size-5" />
        </Button>
      </form>
    </Form>
  );
}
