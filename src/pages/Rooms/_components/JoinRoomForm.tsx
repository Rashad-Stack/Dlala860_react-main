import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useJoinRoom from "./use-join-room";

export default function JoinRoomForm() {
  const { form, onSubmit } = useJoinRoom();
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-border dark:bg-primary/40 flex overflow-hidden rounded-md pl-4"
      >
        <FormLabel className="!mb-0 flex items-center gap-2 !pt-0 !pr-0 !pb-0 !pl-0">
          <Icon src="/icons/keyboard.svg" />
        </FormLabel>
        <FormField
          control={form.control}
          name="codeLink"
          render={({ field }) => (
            <FormItem className="!mb-0 flex-1 !pt-0 !pr-0 !pb-0 !pl-0">
              <FormControl>
                <Input
                  placeholder="Enter code or link to join"
                  {...field}
                  className="mt-0.5 rounded-none border-none !bg-inherit outline-none focus:border-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" className="rounded-none">
          Join
        </Button>
      </form>
    </Form>
  );
}
