import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import useModal from "@/components/Modal/useModal";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useGetConversationsQuery } from "@/store/api/chat.api";
import { useSearchParams } from "react-router";
import MessageCard from "./MessageCard";
import NewChats from "./NewChats";
import Search from "./Search";

interface ChatListProps {
  handleOpenChange: (open: boolean) => void;
  close: (queries: string[]) => void;
}

export default function MessageList({
  handleOpenChange,
  close,
}: ChatListProps) {
  const { open } = useModal();
  const [searchParams] = useSearchParams();
  const unreade = searchParams.get("message");
  const NewChat = searchParams.get("new-chat");

  const { data: allConvertionsRes, isLoading } = useGetConversationsQuery();
  const allConversations = allConvertionsRes?.data || [];

  // Sort conversations by most recent message (latest first)
  const conversations = [...allConversations].sort((a, b) => {
    // Get the latest message timestamp from each conversation
    const aLastMessage = a.messages?.[0]?.createdAt || a.updatedAt;
    const bLastMessage = b.messages?.[0]?.createdAt || b.updatedAt;

    // Sort descending (newest first)
    return new Date(bLastMessage).getTime() - new Date(aLastMessage).getTime();
  });

  return (
    <>
      <div className="flex items-center justify-between gap-4 max-md:px-4">
        <div className="flex items-center gap-4">
          {!NewChat && (
            <Button
              variant="outline"
              size={"icon"}
              className="size-8 rounded-full"
              onClick={() => handleOpenChange(false)}
            >
              <Icon src="/icons/close.svg" className="size-5" />
            </Button>
          )}

          {NewChat && (
            <Button
              variant="outline"
              size={"icon"}
              className="size-8 rounded-full"
              onClick={() => close(["new-chat"])}
            >
              <Icon src="/icons/back.svg" className="size-5" />
            </Button>
          )}
          <h1 className="text-2xl font-medium">Chats</h1>
        </div>

        <Button onClick={() => open([{ modalId: "new-chat", openId: "true" }])}>
          New chat
        </Button>
      </div>
      <Search className="bg-background mt-6 rounded-sm border-none" />

      {!NewChat && (
        <>
          <div className="flex gap-4 max-md:px-4">
            <Button
              variant={unreade ? "outline" : "default"}
              size={"sm"}
              onClick={() => close(["message"])}
              className={cn("border", {
                "dark:bg-input border-input text-white": !unreade,
              })}
            >
              All
            </Button>

            <OpenModal query={[{ openId: "unread", modalId: "message" }]}>
              <Button
                variant={!unreade ? "outline" : "default"}
                size={"sm"}
                className={cn("text-muted-foreground border", {
                  "dark:bg-input border-input text-white": unreade,
                })}
              >
                <span>Unread</span>

                <span className="relative">
                  <span>12</span>
                  <span className="bg-primary absolute size-2 rounded-full" />
                </span>
              </Button>
            </OpenModal>
          </div>

          {/* my conversations alls (skeliton i can use) */}
          <ScrollArea className="h-[400px] max-md:px-4 max-md:pb-6">
            {isLoading && (
              <div className="text-muted-foreground flex h-full items-center justify-center">
                Loading conversations...
              </div>
            )}

            {!isLoading && conversations.length === 0 && (
              <div className="text-muted-foreground flex h-full items-center justify-center">
                No conversations yet
              </div>
            )}

            {!isLoading &&
              conversations.length > 0 &&
              conversations.map((conversationCard) => (
                <OpenModal
                  key={conversationCard.id}
                  query={[
                    {
                      openId: conversationCard?.receiver?.id,
                      modalId: "receiverId",
                    },
                  ]}
                >
                  <MessageCard conversationCard={conversationCard} />
                </OpenModal>
              ))}
          </ScrollArea>
        </>
      )}

      {NewChat && <NewChats />}
    </>
  );
}
