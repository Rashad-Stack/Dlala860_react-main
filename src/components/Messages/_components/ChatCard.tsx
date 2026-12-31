import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import type { IChat } from ".";

interface ChatCardProps {
  chat: IChat;
}

function formatChatTime(timestamp: Date) {
  const date = new Date(timestamp);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);

  if (diffMinutes < 1) return "Just now";

  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  if (isToday) {
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  // Yesterday
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate();

  if (isYesterday) {
    return "Yesterday";
  }

  // Within last week
  const daysDiff = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (daysDiff < 7) {
    return date.toLocaleDateString([], { weekday: "short" });
  }

  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

export default function ChatCard({ chat }: ChatCardProps) {
  const [timeText, setTimeText] = useState(formatChatTime(chat.timestamp));
  const isOptimistic = chat.id.startsWith("temp-");

  useEffect(() => {
    // Update every 30 seconds
    const interval = setInterval(() => {
      setTimeText(formatChatTime(chat.timestamp));
    }, 30000);

    setTimeText(formatChatTime(chat.timestamp));

    return () => clearInterval(interval);
  }, [chat.timestamp]);

  return (
    <div
      className={cn(
        "group animate-in fade-in-0 slide-in-from-bottom-2 flex items-end gap-2 duration-300",
        {
          "flex-row-reverse": chat.sendByMe,
        },
      )}
    >
      {/* Avatar - Only show for received messages */}
      {!chat.sendByMe && (
        <Avatar className="ring-background size-7 ring-2">
          <AvatarImage src={chat.avatar} alt={chat.name} />
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            {chat.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      )}

      {/* Message Bubble */}
      <div
        className={cn("flex max-w-[75%] flex-col gap-1", {
          "items-end": chat.sendByMe,
          "items-start": !chat.sendByMe,
        })}
      >
        {/* Sender Name (only for received) */}
        {!chat.sendByMe && (
          <span className="text-muted-foreground px-2 text-[10px] font-semibold">
            {chat.name}
          </span>
        )}

        {/* Message Content */}
        <div
          className={cn(
            "relative rounded-2xl px-4 py-2.5 shadow-sm transition-all duration-200",
            "group-hover:shadow-md",
            {
              // Sent messages - Use primary theme color
              "bg-primary text-primary-foreground rounded-br-sm": chat.sendByMe,
              // Received messages - Muted background
              "bg-muted dark:bg-muted/50 text-foreground rounded-bl-sm":
                !chat.sendByMe,
              // Optimistic (sending) - slightly transparent
              "opacity-70": isOptimistic,
            },
          )}
        >
          {/* Message Text */}
          <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">
            {chat.message}
          </p>

          {/* Timestamp + Status */}
          <div
            className={cn("mt-1 flex items-center justify-end gap-1", {
              "text-primary-foreground/70": chat.sendByMe,
              "text-muted-foreground": !chat.sendByMe,
            })}
          >
            <time className="text-[10px] font-medium">{timeText}</time>

            {/* Status indicator for sent messages */}
            {chat.sendByMe && (
              <div className="flex items-center">
                {isOptimistic ? (
                  // Sending indicator (spinning)
                  <svg
                    className="text-primary-foreground/70 size-3 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                ) : (
                  // Delivered checkmark
                  <svg
                    className="text-primary-foreground/90 size-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
                  </svg>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
