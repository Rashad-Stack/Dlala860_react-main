import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import ChatCard from "./ChatCard";
import MessageForm from "./MessageForm";
import {
  useGetAiMessagesQuery,
  useSendAiMessageMutation,
} from "@/store/api/aiCoach";
import { useEffect, useRef } from "react";
import Icon from "@/components/Icon";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function AIChatList() {
  const { data, isLoading } = useGetAiMessagesQuery();
  const [sendMessage, { isLoading: isSending }] = useSendAiMessageMutation();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (data?.messages?.length) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [data?.messages]);

  const handlePromptClick = async (prompt: string) => {
    try {
      await sendMessage({ message: prompt }).unwrap();
    } catch (error) {
      console.error("Failed to send suggested prompt:", error);
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="bg-card flex w-full flex-1 flex-col rounded-xl p-5">
      <ScrollArea className="h-[calc(100vh-380px)]">
        {isLoading && (
          <div className="space-y-4 p-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`flex gap-3 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}
              >
                <Skeleton className="size-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-20 w-64 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && (!data?.messages || data.messages.length === 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex min-h-[calc(100vh-420px)] flex-col items-center justify-center p-10 text-center"
          >
            <div className="bg-primary/10 mb-6 flex size-24 items-center justify-center rounded-full border border-dashed border-primary/30">
              <Icon src="/icons/bot.svg" className="size-12" />
            </div>
            <h2 className="mb-2 text-3xl font-extrabold tracking-tight">
              How can I help you today?
            </h2>
            <p className="max-w-md text-balance text-lg font-light text-muted-foreground">
              Ask me anything about your studies, schedules, or complex topics.
              I'm your <strong>AI Coach</strong>, and I'm here to help you
              succeed!
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                "Study tips for exams",
                "Explain quantum physics",
                "Create a study schedule",
              ].map((tip) => (
                <button
                  key={tip}
                  onClick={() => handlePromptClick(tip)}
                  disabled={isSending}
                  className="cursor-pointer rounded-full border border-border bg-background/50 px-4 py-2 text-sm transition-all hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-50"
                >
                  {tip}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {data?.messages.map((msg, index) => (
          <ChatCard
            key={index}
            chat={{
              id: `${index}`,
              content: msg.content,
              time: new Date(msg.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
              isBot: msg.role === "assistant" || msg.role === "thinking",
            }}
          />
        ))}

        {/* REQUIRED scroll anchor */}
        <div ref={bottomRef} />
      </ScrollArea>

      <MessageForm />
    </div>
  );
}
