import Icon from "@/components/Icon";
import useModal from "@/components/Modal/useModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchParams } from "react-router";
import ChatCard from "./ChatCard";
import ChatForm from "./ChatForm";
import { useEffect, useState, useRef } from "react";
import { useAppSelector } from "@/hooks";
import { io, Socket } from "socket.io-client";
import type { ISendMessage } from "./messages";
import type { Message } from "@/types";
import { useGetUserByIdQuery } from "@/store/api/user.api";
import { useGetMeQuery } from "@/store/api/auth.api";
import {
  useCreateConversationMutation,
  useGetMessagesQuery,
} from "@/store/api/chat.api";

export default function ChatList() {
  const { close } = useModal();
  const [searchParams] = useSearchParams();
  const receiverId = searchParams.get("receiverId");

  const { data: receiver, isLoading: isReceiverLoading } = useGetUserByIdQuery(
    receiverId ?? "",
    { skip: !receiverId },
  );
  const { data: currentUser } = useGetMeQuery();

  // ref -socket and auto scroll bottom
  const socketRef = useRef<Socket | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  // ref to prevent duplicate API calls
  const conversationCreatedRef = useRef<string | null>(null);
  // ref to track connection state (avoids stale closure in sendMessage)
  const isConnectedRef = useRef(false);

  // state //done
  const [isConnected, setIsConnected] = useState(false);
  const token = useAppSelector((state) => state.auth?.token);
  const [chatId, setChatId] = useState("");
  const [chats, setChats] = useState<Message[]>([]);

  const [createConversation, { isLoading: isCreatingChat }] =
    useCreateConversationMutation();

  // Create or get existing conversation - with duplicate prevention
  useEffect(() => {
    // Guard 1: No receiverId = no call
    if (!receiverId) return;

    // Guard 2: Already initiated call for this receiver = no call
    // This ref persists across re-renders and prevents duplicate API calls
    if (conversationCreatedRef.current === receiverId) return;

    // Mark that we're creating conversation for this receiver
    conversationCreatedRef.current = receiverId;

    createConversation({ participantIds: [receiverId] })
      .unwrap()
      .then((data) => {
        // console.log("Conversation created:", data.id);
        setChatId(data.id);
      })
      .catch(() => {
        // console.error("Failed to create conversation:", error);
        // Reset ref on error so user can retry
        conversationCreatedRef.current = null;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [receiverId]); // ✅ Only re-run when receiverId changes

  // get all message from Db
  const { data: messagesData, isLoading: isMessagesLoading } =
    useGetMessagesQuery(
      { chatId, page: 1 },
      {
        skip: !chatId,
      },
    );

  const isLoading = isReceiverLoading || isCreatingChat || isMessagesLoading;

  // Scroll to bottom helper
  const scrollToBottom = () => {
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Sync messages from DB - MERGE instead of REPLACE to preserve socket messages
  const initialLoadRef = useRef<string | null>(null);

  useEffect(() => {
    if (messagesData?.data && chatId) {
      // Only do initial load once per chatId
      if (initialLoadRef.current === chatId) {
        // console.log("📦 DB messages already loaded for this chat, skipping...");
        return;
      }

      initialLoadRef.current = chatId;
      // console.log(
      //   "📦 Loading initial messages from DB:",
      //   messagesData.data.length,
      // );

      // Merge DB messages with any existing socket messages
      setChats((prevChats) => {
        const existingIds = new Set(prevChats.map((m) => m.id));
        const newFromDb = messagesData.data.filter(
          (m) => !existingIds.has(m.id),
        );

        // Combine: existing (socket/optimistic) + new from DB
        const merged = [...prevChats, ...newFromDb];

        // Sort by createdAt descending (newest first)
        merged.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );

        return merged;
      });
      scrollToBottom();
    }
  }, [messagesData, chatId]);

  // Socket.IO connection - connects to the same chatId namespace
  useEffect(() => {
    if (!chatId || !token) return;

    // Use URL query parameters + explicit options to match working Group Chat logic
    const socket = io(
      `${import.meta.env.VITE_API_URL}/api/v1/message?chatId=${chatId}`,
      {
        auth: { token },
        withCredentials: true,
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
      },
    );

    socketRef.current = socket;

    // Connection established
    socket.on("connect", () => {
      // console.log("✅ Personal Chat Socket connected:", chatId);
      isConnectedRef.current = true;
      setIsConnected(true);
    });

    // Receive new messages from any client in this chatId
    socket.on("newMessage", (response) => {
      // console.log("📩 New message received:", response);

      // Handle different response structures from backend
      // Backend sends: { message: 'Message sent successfully', data: {...} }
      const messageData = response?.data || response;

      if (messageData && messageData.id) {
        setChats((prev) => {
          // Filter out any temp messages (optimistic updates) with same content
          // and check for duplicates
          const filtered = prev.filter((m) => {
            // Remove temp messages (they start with "temp-")
            if (m.id.startsWith("temp-") && m.content === messageData.content) {
              // console.log("🔄 Replacing temp message with real one:", m.id);
              return false;
            }
            // Also check for exact ID match (duplicate prevention)
            if (m.id === messageData.id) {
              // console.log("⚠️ Duplicate message ignored:", messageData.id);
              return true; // Keep the existing one, don't add new
            }
            return true;
          });

          // Check if we already have this exact message ID
          const alreadyExists = filtered.some((m) => m.id === messageData.id);
          if (alreadyExists) {
            return filtered;
          }

          // console.log("✅ Adding new message to chat:", messageData.id);
          return [messageData, ...filtered];
        });
        scrollToBottom();
      } else {
        console.error("❌ Invalid message format received:", response);
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("❌ Socket disconnected");
      isConnectedRef.current = false;
      setIsConnected(false);
    });

    // Handle connection errors
    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    // Handle general errors from server
    socket.on("error", (error) => {
      console.error("Socket error from server:", error);
    });

    // Listen for joinedChat confirmation
    socket.on("joinedChat", (data) => {
      console.log("Successfully joined chat:", data.chatId);
    });

    // Cleanup on unmount or chatId change
    return () => {
      socket.disconnect();
      socketRef.current = null;
      setIsConnected(false);
    };
  }, [chatId, token]);

  // Send message via Socket.IO
  const sendMessage = (content: string) => {
    if (!chatId) {
      console.error("❌ Cannot send message: Chat ID is missing");
      return;
    }
    if (!token) {
      console.error("❌ Cannot send message: Token is missing");
      return;
    }
    if (!socketRef.current) {
      console.error("❌ Cannot send message: Socket instance is invalid");
      return;
    }
    // Use ref instead of state to avoid stale closure issues
    if (!isConnectedRef.current) {
      // console.log("⏳ Socket not connected yet, will retry...");

      // Show optimistic message immediately anyway
      const tempId = `temp-${Date.now()}`;
      const optimisticMessage = {
        id: tempId,
        content,
        chatId,
        senderId: currentUser?.id || "",
        receiverId: receiverId || "",
        createdAt: new Date().toISOString(),
        sender: {
          id: currentUser?.id || "",
          username: currentUser?.username || "",
          avatarUrl: currentUser?.avatarUrl || "",
          name: currentUser?.name || "",
        },
        isRead: false,
      } as Message;

      setChats((prev) => [optimisticMessage, ...prev]);
      scrollToBottom();

      // Wait for socket to connect and retry
      const retryInterval = setInterval(() => {
        if (isConnectedRef.current && socketRef.current) {
          clearInterval(retryInterval);
          // console.log("🔄 Socket connected! Sending delayed message...");

          const messageData: ISendMessage = {
            content,
            chatId,
            files: [],
          };

          socketRef.current.emit(
            "createMessage",
            messageData,
            (response: { success: boolean; error?: string }) => {
              if (!response?.success) {
                console.error("❌ Delayed send failed:", response?.error);
                setChats((prev) => prev.filter((m) => m.id !== tempId));
              } else {
                // console.log("✅ Delayed message sent successfully!");
              }
            },
          );
        }
      }, 500);

      // Stop retrying after 10 seconds
      setTimeout(() => {
        clearInterval(retryInterval);
        if (!isConnectedRef.current) {
          console.error(
            "❌ Gave up waiting for chat socket connection after 10s",
          );
          setChats((prev) => prev.filter((m) => m.id !== tempId));
        }
      }, 10000);

      return;
    }

    // Create optimistic message to show immediately
    const tempId = `temp-${Date.now()}`;
    const optimisticMessage = {
      id: tempId,
      content,
      chatId,
      senderId: currentUser?.id || "",
      receiverId: receiverId || "",
      createdAt: new Date().toISOString(),
      sender: {
        id: currentUser?.id || "",
        username: currentUser?.username || "",
        avatarUrl: currentUser?.avatarUrl || "",
        name: currentUser?.name || "",
      },
      isRead: false,
    } as Message;

    // Add optimistic message immediately (user sees it right away!)
    setChats((prev) => [optimisticMessage, ...prev]);
    scrollToBottom();
    // console.log("🚀 Optimistic message added:", tempId);

    const messageData: ISendMessage = {
      content,
      chatId,
      files: [],
    };

    socketRef.current.emit(
      "createMessage",
      messageData,
      (response: { success: boolean; error?: string }) => {
        if (!response?.success) {
          console.error("❌ Send failed:", response?.error);
          // Remove optimistic message on failure
          setChats((prev) => prev.filter((m) => m.id !== tempId));
        } else {
          // console.log("✅ Message sent successfully via Socket.IO");
          // The real message will come via newMessage event
          // We'll remove the temp message when the real one arrives
        }
      },
    );
  };

  // console.log("Message___________________________________", chats);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 max-sm:px-4">
        <Button
          onClick={() => close(["receiverId"])}
          variant="outline"
          size="icon"
          className="size-8 rounded-full"
        >
          <Icon src="/icons/back.svg" className="size-5" />
        </Button>

        <Avatar className="size-10">
          <AvatarImage
            src={receiver?.avatarUrl || "https://github.com/shadcn.png"}
          />
          <AvatarFallback>
            {receiver?.username?.charAt(0).toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>

        <h1 className="flex items-center gap-2 text-xl">
          {isReceiverLoading || isCreatingChat || isMessagesLoading ? (
            <Skeleton className="h-6 w-32" />
          ) : (
            `Chat with ${receiver?.name || "Unknown"}`
          )}
          {isConnected && (
            <span
              className="size-2 rounded-full bg-green-500"
              title="Connected"
            />
          )}
        </h1>
      </div>

      <ScrollArea className="h-[400px]">
        <div className="flex flex-col-reverse gap-2">
          {isLoading ? (
            <div className="space-y-4 p-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}
                >
                  <Skeleton className="size-8 rounded-full" />
                  <Skeleton className="h-12 w-48 rounded-xl" />
                </div>
              ))}
            </div>
          ) : chats.length === 0 ? (
            <div className="flex h-[400px] items-center justify-center">
              <p className="text-muted-foreground text-center text-lg">
                Start conversation
              </p>
            </div>
          ) : (
            <>
              <div ref={bottomRef} />
              {chats.map((chat) => (
                <ChatCard
                  key={chat.id}
                  chat={{
                    id: chat.id,
                    avatar: chat.sender?.avatarUrl || "",
                    message: chat.content,
                    name: chat.sender?.name || chat.sender?.username || "User",
                    sendByMe: chat.senderId === currentUser?.id,
                    timestamp: new Date(chat.createdAt),
                  }}
                />
              ))}
            </>
          )}
        </div>
      </ScrollArea>
      <ChatForm onSendMessage={(content) => sendMessage(content)} />
    </div>
  );
}
