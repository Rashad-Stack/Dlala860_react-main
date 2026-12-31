import Icon from "@/components/Icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useState } from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useParams } from "react-router";
import useGroupChat from "./use-group-chat";
import GroupChatForm from "./GroupChatForm";

export default function GroupMessage() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { id: roomId } = useParams();

  const {
    messages,
    isConnected,
    isMessagesLoading,
    sendMessage,
    sendTyping,
    typingUsers,
    bottomRef,
    currentUser,

  } = useGroupChat({ roomId });

  return (
    <Popover modal open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          className={cn("size-12 rounded-xl transition-all duration-300", {
            "bg-chart-2 shadow-lg shadow-chart-2/30": isOpen,
          })}
        >
          <Icon src="/icons/message.svg" className="size-8" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="center"
        className="bg-card w-full max-w-sm overflow-hidden rounded-3xl border-none p-6 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]"
      >
        <div className="flex w-full items-center justify-between gap-4 pb-4">
          <h1 className="flex items-center gap-2 text-[22px] font-semibold">
            <Icon src="/icons/message.svg" className="size-6" />
            <span>Session Conversation</span>
            {isConnected && (
              <span
                className="size-2 rounded-full bg-green-500"
                title="Connected"
              />
            )}
          </h1>
          <div className="flex items-center gap-2">
            <Button
              className="dark:bg-input size-8 rounded-full"
              variant={"outline"}
              onClick={() => setIsOpen(false)}
            >
              <Icon src="/icons/close.svg" className="size-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="h-[68vh] py-6 pr-5">
          <div className="flex flex-col-reverse gap-2">
            {isMessagesLoading ? (
              <div className="text-muted-foreground flex h-full items-center justify-center">
                Loading messages...
              </div>
            ) : messages.length === 0 ? (
              <div className="flex h-[400px] items-center justify-center">
                <p className="text-muted-foreground text-center text-lg">
                  Start the conversation
                </p>
              </div>
            ) : (
              <>
                <div ref={bottomRef} />
                {messages.map((msg) => (
                  <MessageCard
                    key={msg.id}
                    message={msg}
                    sendByMe={msg.senderId === currentUser?.id}
                  />
                ))}
              </>
            )}

            {/* Typing Indicator */}
            {typingUsers.length > 0 && (
              <div className="flex items-center gap-2 px-4 py-2">
                <div className="flex gap-1">
                  <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]"></span>
                  <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]"></span>
                  <span className="size-2 animate-bounce rounded-full bg-muted-foreground"></span>
                </div>
                <span className="text-muted-foreground text-xs">
                  {typingUsers.length === 1
                    ? "Someone is typing..."
                    : `${typingUsers.length} people are typing...`}
                </span>
              </div>
            )}
          </div>
        </ScrollArea>

        <GroupChatForm
          onSendMessage={(content) => sendMessage(content)}
          onTyping={(isTyping) => sendTyping(isTyping)}
        />
      </PopoverContent>
    </Popover>
  );
}

// Message Card component - Modern WhatsApp/Telegram inspired design
interface MessageCardProps {
  message: {
    id: string;
    content: string;
    createdAt: string;
    sender: {
      id: string;
      username: string;
      avatarUrl: string | null;
      name?: string;
    };
  };
  sendByMe: boolean;
}

function MessageCard({ message, sendByMe }: MessageCardProps) {
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  };

  const isOptimistic = message.id.startsWith("temp-");

  return (
    <div
      className={cn(
        "group flex items-end gap-2 animate-in fade-in-0 slide-in-from-bottom-2 duration-300",
        {
          "flex-row-reverse": sendByMe,
        },
      )}
    >
      {/* Avatar */}
      {!sendByMe && (
        <Avatar className="size-7 ring-2 ring-background">
          <AvatarImage
            src={message.sender?.avatarUrl || ""}
            alt={message.sender?.name || message.sender?.username}
          />
          <AvatarFallback className="text-xs bg-primary text-primary-foreground">
            {(message.sender?.name || message.sender?.username || "U")
              .charAt(0)
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>
      )}

      {/* Message Bubble */}
      <div
        className={cn("flex flex-col max-w-[75%] gap-1", {
          "items-end": sendByMe,
          "items-start": !sendByMe,
        })}
      >
        {/* Sender Name (only for others) */}
        {!sendByMe && (
          <span className="px-2 text-[10px] font-semibold text-muted-foreground">
            {message.sender?.name || message.sender?.username || "User"}
          </span>
        )}

        {/* Message Content */}
        <div
          className={cn(
            "relative rounded-2xl px-4 py-2.5 shadow-sm transition-all duration-200",
            "group-hover:shadow-md",
            {
              // Sent messages - Use primary theme color
              "bg-primary text-primary-foreground rounded-br-sm":
                sendByMe,
              // Received messages - Neutral background
              "bg-muted dark:bg-muted/50 text-foreground rounded-bl-sm":
                !sendByMe,
              // Optimistic message - slightly transparent
              "opacity-70": isOptimistic,
            },
          )}
        >
          {/* Message Text */}
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </p>

          {/* Timestamp + Status */}
          <div
            className={cn("mt-1 flex items-center justify-end gap-1", {
              "text-primary-foreground/70": sendByMe,
              "text-muted-foreground": !sendByMe,
            })}
          >
            <time className="text-[10px] font-medium">
              {formatTime(message.createdAt)}
            </time>

            {/* Read Receipt for sent messages */}
            {sendByMe && (
              <div className="flex items-center">
                {isOptimistic ? (
                  // Sending indicator
                  <svg
                    className="size-3 animate-spin text-primary-foreground/70"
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
                  // Delivered checkmarks
                  <svg
                    className="size-3.5 text-primary-foreground/90"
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
