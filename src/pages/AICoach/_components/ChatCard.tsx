import Icon from "@/components/Icon";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatCardProps {
  chat: {
    id: string;
    content: string;
    time: string;
    isBot: boolean;
  };
}

export default function ChatCard({ chat }: ChatCardProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl mx-auto gap-3 not-first:mt-6",
        chat.isBot ? "justify-start" : "justify-end"
      )}
    >
      {/* Bot avatar (left only) */}
      {chat.isBot && (
        <span className="grid size-10 shrink-0 place-content-center rounded-full border-2 p-2">
          <Icon src="/icons/bot.svg" className="size-6" />
        </span>
      )}

      {/* Message bubble */}
      <div
        className={cn(
          "flex max-w-[85%] flex-col rounded-lg p-5",
          chat.isBot
            ? "bg-[#EEF4FF] dark:bg-input/50"
            : "bg-[#F4F5F7] dark:bg-input"
        )}
      >
        {chat.isBot ? (
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {chat.content}
            </ReactMarkdown>
          </div>
        ) : (
          <p>{chat.content}</p>
        )}

        <p className="mt-1 text-xs font-light">{chat.time}</p>
      </div>

      {/* Spacer to balance bot avatar */}
      {!chat.isBot && <div className="w-10 shrink-0" />}
    </div>
  );
}
