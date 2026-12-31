import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useChat from "./use-chat";

interface ChatFormProps {
  onSendMessage: (content: string, files?: File[]) => void;
}

export default function ChatForm({ onSendMessage }: ChatFormProps) {
  const { form } = useChat();

  const handleSubmit = (values: { text: string | File | File[] }) => {
    // Check if text is string
    if (typeof values.text === "string" && values.text.trim()) {
      onSendMessage(values.text);
    }
    // Handle files if implemented later
    form.reset();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="relative mt-4 flex w-full flex-col max-sm:px-4"
      >
        <div className="relative flex w-full">
          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input
                    placeholder="Type a message"
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(e) => form.setValue("text", e.target.value)}
                    className="bg-ring dark:bg-input rounded-full border-none pr-10"
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <Button
            type="submit"
            variant={"link"}
            size={"icon"}
            className="absolute top-1/2 right-1 z-10 size-8 -translate-y-1/2 rounded-full"
            disabled={
              form.formState.isSubmitting || form.formState.isValidating
            }
          >
            <Icon src="/icons/message-send.svg" className="size-6=5" />
          </Button>
        </div>
      </form>
    </Form>
  );
}
