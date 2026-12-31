import { useEffect, useState, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { useAppSelector } from "@/hooks";
import { useGetMeQuery } from "@/store/api/auth.api";
import {
    useGetRoomMessagesQuery,
    type RoomMessage,
} from "@/store/api/room.api";

interface SendMessagePayload {
    content: string;
    roomId: string;
    senderId: string;
    receiverId: string;
    files?: { url: string; type: string }[];
}

interface UseGroupChatProps {
    roomId: string | undefined;
}

export default function useGroupChat({ roomId }: UseGroupChatProps) {

    const socketRef = useRef<Socket | null>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const [messages, setMessages] = useState<RoomMessage[]>([]);
    const [isConnected, setIsConnected] = useState(false);
    const [typingUsers, setTypingUsers] = useState<string[]>([]);

    const token = useAppSelector((state) => state.auth?.token);
    const { data: currentUser } = useGetMeQuery();

    // Fetch initial messages from database
    const { data: messagesData, isLoading: isMessagesLoading } =
        useGetRoomMessagesQuery(
            { roomId: roomId ?? "", page: 1, limit: 50 },
            { skip: !roomId },
        );

    // Scroll to bottom helper
    const scrollToBottom = useCallback(() => {
        setTimeout(() => {
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }, []);

    // Populate messages from database when data loads
    useEffect(() => {
        if (messagesData?.data && messagesData.data.length > 0) {
            setMessages(messagesData.data);
            // Delay scroll to ensure DOM is updated
            setTimeout(() => scrollToBottom(), 200);
        }
    }, [messagesData, scrollToBottom]);

    // Send message via Socket.IO with optimistic updates and retry
    const sendMessage = useCallback(
        (content: string) => {
            if (!roomId) {
                console.error("Cannot send message: Room ID is missing");
                return;
            }
            if (!token) {
                console.error("Cannot send message: Token is missing");
                return;
            }
            if (!currentUser?.id) {
                console.error("Cannot send message: Current user not found");
                return;
            }

            // Create optimistic message
            const tempId = `temp-${Date.now()}`;
            const optimisticMessage: RoomMessage = {
                id: tempId,
                content,
                createdAt: new Date().toISOString(),
                senderId: currentUser.id,
                receiverId: null, // Group chat doesn't have a specific receiver
                roomId,
                isRead: false,
                sender: {
                    id: currentUser.id,
                    username: currentUser.username,
                    avatarUrl: currentUser.avatarUrl,
                    name: currentUser.name || currentUser.username,
                },
            };

            // Show optimistic message immediately
            setMessages((prev) => [optimisticMessage, ...prev]);
            scrollToBottom();

            const messageData: SendMessagePayload = {
                content,
                roomId,
                senderId: currentUser.id,
                receiverId: "", // Group chat doesn't have a specific receiver
                files: [],
            };

            // If socket not connected, wait and retry
            if (!socketRef.current || !isConnected) {
                // console.log("⏳ Socket connecting... Will retry sending");

                const retryInterval = setInterval(() => {
                    if (socketRef.current && isConnected) {
                        clearInterval(retryInterval);
                        // console.log("🔄 Socket connected! Sending delayed message...");

                        socketRef.current.emit(
                            "createMessage",
                            messageData,
                            (response: { success: boolean; error?: string }) => {
                                if (!response?.success) {
                                    console.error("❌ Delayed send failed:", response?.error);
                                    // Remove optimistic message on failure
                                    setMessages((prev) =>
                                        prev.filter((m) => m.id !== tempId),
                                    );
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
                    if (!isConnected) {
                        console.error("❌ Gave up waiting for room socket connection after 10s");
                        // Remove optimistic message
                        setMessages((prev) => prev.filter((m) => m.id !== tempId));
                    }
                }, 10000);

                return;
            }

            // Socket is connected, send immediately
            socketRef.current.emit(
                "createMessage",
                messageData,
                (response: { success: boolean; error?: string }) => {
                    if (!response?.success) {
                        console.error("❌ Send failed:", response?.error);
                        // Remove optimistic message on failure
                        setMessages((prev) => prev.filter((m) => m.id !== tempId));
                    } else {
                        // console.log("✅ Message sent successfully!");
                    }
                },
            );
        },
        [roomId, token, isConnected, currentUser, scrollToBottom],
    );

    // Send typing indicator
    const sendTyping = useCallback(
        (isTyping: boolean) => {
            if (!socketRef.current || !roomId) return;
            socketRef.current.emit("typing", { roomId, isTyping });
        },
        [roomId],
    );

    // Socket.IO connection
    useEffect(() => {
        if (!roomId || !token) return;

        const socket = io(
            `${import.meta.env.VITE_API_URL}/api/v1/room?roomId=${roomId}`,
            {
                auth: { token },
                withCredentials: true,
                transports: ["websocket", "polling"],
            },
        );

        socketRef.current = socket;

        // Connection established
        socket.on("connect", () => {
            // console.log("Room Socket connected");
            setIsConnected(true);
        });

        // Receive new messages from any client in this room
        socket.on("newMessage", (response) => {
            // console.log("📩 New room message:", response);
            const messageData = response?.data || response;

            if (messageData?.id) {
                setMessages((prev) => {
                    // Filter out temp messages with same content
                    const filtered = prev.filter((m) => {
                        // Remove temp messages (optimistic updates)
                        if (m.id.startsWith("temp-") && m.content === messageData.content) {
                            // console.log("🔄 Replacing temp message with real one:", m.id);
                            return false;
                        }
                        // Check for exact ID match (duplicate prevention)
                        if (m.id === messageData.id) {
                            // console.log("⚠️ Duplicate message ignored:", messageData.id);
                            return true; // Keep existing, don't add new
                        }
                        return true;
                    });

                    // Check if message already exists
                    const alreadyExists = filtered.some((m) => m.id === messageData.id);
                    if (alreadyExists) return filtered;

                    // console.log("✅ Adding new message to room:", messageData.id);
                    return [messageData, ...filtered];
                });
                scrollToBottom();
            }
        });

        // Handle disconnection
        socket.on("disconnect", () => {
            // console.log("Room Socket disconnected");
            setIsConnected(false);
        });

        // Handle connection errors
        socket.on("connect_error", (error) => {
            console.error("Room Socket connection error:", error.message);
        });

        // Handle general errors from server
        socket.on("error", (error) => {
            console.error("Room Socket error from server:", error);
        });

        // Listen for joinedChat confirmation
        socket.on("joinedChat", () => {
            // console.log("Successfully joined room chat:", data.roomId);
        });

        // Listen for user joined
        socket.on("userJoined", () => {
            // console.log("User joined room:", userId);
        });

        // Listen for user left
        socket.on("userLeft", () => {
            // console.log("User left room:", userId);
        });

        // Listen for typing indicator
        socket.on("typing", ({ userId, isTyping }) => {
            setTypingUsers((prev) =>
                isTyping
                    ? [...prev.filter((id) => id !== userId), userId]
                    : prev.filter((id) => id !== userId),
            );
        });

        // Cleanup on unmount or roomId change
        return () => {
            socket.disconnect();
            socketRef.current = null;
            setIsConnected(false);
        };
    }, [roomId, token, scrollToBottom]);

    return {
        messages,
        setMessages,
        isConnected,
        isMessagesLoading,
        typingUsers,
        sendMessage,
        sendTyping,
        bottomRef,
        scrollToBottom,
        currentUser,
    };
}
