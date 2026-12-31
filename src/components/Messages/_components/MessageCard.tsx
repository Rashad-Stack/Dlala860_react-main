import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ConversationCard } from "@/types";
import { useSearchParams } from "react-router";

interface MessageCardProps {
  conversationCard: ConversationCard;
}

/**
 * Format last message time based on local time
 * - Today  → hh:mm AM/PM
 * - Older → DD MMM YYYY, hh:mm AM/PM
 */
function formatLastMessageTime(utcDate: string) {
  const date = new Date(utcDate); // UTC → local
  const now = new Date();

  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  // 1️⃣ Today → time only
  if (isToday) {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  const isSameYear = date.getFullYear() === now.getFullYear();

  // 2️⃣ Same year but older month → NO year
  if (isSameYear) {
    return date.toLocaleString([], {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  // 3️⃣ Different year → show year
  return date.toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function MessageCard({ conversationCard }: MessageCardProps) {
  const [searchParams] = useSearchParams();
  const NewChat = searchParams.get("new-chat");

  // Receiver (other user)
  const receiver = conversationCard.receiver;

  // Last message (assuming sorted DESC from backend)
  const lastMessage = conversationCard.messages[0];

  return (
    <div className="dark:bg-input my-4 flex h-20 cursor-pointer items-center gap-2 border-b border-gray-300 bg-white p-3 transition-colors not-last:border-b hover:bg-gray-50 dark:hover:bg-gray-800">
      {/* Avatar */}
      <Avatar className="size-12">
        <AvatarImage src={receiver?.avatarUrl || ""} alt={receiver?.username} />
        <AvatarFallback className="bg-linear-to-br from-blue-500 to-purple-500 text-white">
          {receiver?.username?.charAt(0).toUpperCase() || "?"}
        </AvatarFallback>
      </Avatar>

      {/* Content */}
      <div className="w-full space-y-2">
        <div className="flex justify-between">
          <h2 className="text-sm font-medium capitalize">{receiver?.name}</h2>

          {!NewChat && lastMessage && (
            <span className="text-muted-foreground text-xs">
              {formatLastMessageTime(lastMessage.createdAt)}
            </span>
          )}
        </div>

        {!NewChat && lastMessage && (
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted-foreground line-clamp-2 text-xs">
              {conversationCard._count.messages > 0 ? (
                <span className="font-bold">{lastMessage.content}</span>
              ) : (
                <span>{lastMessage.content}</span>
              )}
            </p>

            {conversationCard._count.messages > 0 && (
              <span className="bg-primary text-background grid size-5 place-content-center rounded-full text-xs">
                {conversationCard._count.messages}
              </span>
            )}
          </div>
        )}

        {!NewChat && !lastMessage && (
          <p className="text-muted-foreground text-xs italic">
            No messages yet
          </p>
        )}
      </div>
    </div>
  );
}
