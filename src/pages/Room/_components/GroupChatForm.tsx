import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useRef } from "react";

interface GroupChatFormProps {
    onSendMessage: (content: string) => void;
    onTyping?: (isTyping: boolean) => void;
}

const formSchema = z.object({
    text: z.string().min(1, { message: "Message cannot be empty." }),
});

export default function GroupChatForm({ onSendMessage, onTyping }: GroupChatFormProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            text: "",
        },
    });

    const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleSubmit = (values: z.infer<typeof formSchema>) => {
        if (values.text.trim()) {
            onSendMessage(values.text);
            form.reset();
            // Stop typing indicator when message is sent
            onTyping?.(false);
        }
    };

    // Handle typing indicator
    const handleInputChange = () => {
        if (!onTyping) return;

        // User is typing
        onTyping(true);

        // Clear previous timeout
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }

        // Set timeout to stop typing indicator after 2 seconds of inactivity
        typingTimeoutRef.current = setTimeout(() => {
            onTyping(false);
        }, 2000);
    };

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
        };
    }, []);

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="relative mt-4 flex w-full flex-col"
            >
                <div className="relative flex w-full">
                    <FormField
                        control={form.control}
                        name="text"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormControl>
                                    <Input
                                        placeholder="Type a message..."
                                        {...field}
                                        onChange={(e) => {
                                            field.onChange(e);
                                            handleInputChange();
                                        }}
                                        className="bg-ring dark:bg-input rounded-full border-none pr-10"
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <Button
                        type="submit"
                        variant={"secondary"}
                        size={"icon"}
                        className="dark:bg-card absolute top-1/2 right-1 z-10 size-8 -translate-y-1/2 rounded-full bg-white"
                        disabled={
                            form.formState.isSubmitting ||
                            !form.watch("text")?.trim()
                        }
                    >
                        <Icon src="/icons/send.svg" className="size-4" />
                    </Button>
                </div>
            </form>
        </Form>
    );
}
