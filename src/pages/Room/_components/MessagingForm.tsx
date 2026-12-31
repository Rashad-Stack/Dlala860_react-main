import useModal from "@/components/Modal/useModal";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useMessaging, {
  whoCanAddToGroupChatOptions,
  whoCanMessageOptions,
} from "./use-messaging";

export default function MessagingForm() {
  const { form, onSubmit } = useMessaging();
  const { close } = useModal();
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="whoCanMessage"
          render={({ field }) => (
            <FormItem className="flex w-full justify-between">
              <FormLabel className="md:text-lg font-medium">
                Who can message
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="border-border w-[180px] cursor-pointer border">
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-input">
                  {whoCanMessageOptions.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      className="dark:hover:bg-card cursor-pointer"
                    >
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="whoCanAddToGroupChat"
          render={({ field }) => (
            <FormItem className="flex w-full justify-between">
              <FormLabel className="md:text-lg font-medium">
                Who can add to group chat
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="border-border w-[180px] cursor-pointer border">
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-input">
                  {whoCanAddToGroupChatOptions.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      className="dark:hover:bg-card cursor-pointer"
                    >
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-between gap-2">
          <Button
            type="reset"
            variant={"secondary"}
            className="bg-input flex-1"
            onClick={() => {
              close(["MessagingTab", "popover"]);

              form.reset();
            }}
          >
            Discard Changes
          </Button>
          <Button
            type="submit"
            size={"lg"}
            className="flex-1"
            disabled={form.formState.isSubmitting || !form.formState.isValid}
          >
            Save
          </Button>
        </div>
      </form>
    </Form>
  );
}
