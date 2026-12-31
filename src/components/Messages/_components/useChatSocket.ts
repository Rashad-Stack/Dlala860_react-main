import { useCallback, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useAppSelector } from "@/hooks";
import { useGetMeQuery } from "@/store/api/auth.api";
import { useGetMessagesQuery } from "@/store/api/chat.api";
import type { Message } from "@/types";

// ============================================================================
// TYPES
// ============================================================================
export type MessageStatus = "sending" | "sent" | "failed";

export interface ChatMessage extends Message {
    status?: MessageStatus;
    tempId?: string;
}

export interface UseChatSocketReturn {
    // State
    messages: ChatMessage[];
    isConnected: boolean;
    isLoading: boolean;
    error: string | null;

    // Actions
    sendMessage: (content: string) => void;

    // Refs for UI
    bottomRef: React.RefObject<HTMLDivElement | null>;
}

// ============================================================================
// HOOK: useChatSocket
// Professional chat hook - receives chatId directly (conversation already created)
// ============================================================================
export function useChatSocket(chatId: string | null): UseChatSocketReturn {
    // -------------------------------------------------------------------------
    // External State & APIs
    // -------------------------------------------------------------------------
    const token = useAppSelector((state) => state.auth?.token);
    const { data: currentUser } = useGetMeQuery();

    // -------------------------------------------------------------------------
    // Internal State
    // -------------------------------------------------------------------------
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isConnected, setIsConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // -------------------------------------------------------------------------
    // Refs (for avoiding stale closures and preventing duplicate calls)
    // -------------------------------------------------------------------------
    const socketRef = useRef<Socket | null>(null);
    const bottomRef = useRef<HTMLDivElement | null>(null);
    const isConnectedRef = useRef(false);
    const messagesInitialized = useRef<string | null>(null);
    const pendingMessages = useRef<Map<string, ChatMessage>>(new Map());

    // -------------------------------------------------------------------------
    // Fetch messages from DB
    // -------------------------------------------------------------------------
    const { data: messagesData, isLoading } = useGetMessagesQuery(
        { chatId: chatId || "", page: 1 },
        { skip: !chatId }
    );

    // -------------------------------------------------------------------------
    // Helper: Scroll to bottom
    // -------------------------------------------------------------------------
    const scrollToBottom = useCallback(() => {
        requestAnimationFrame(() => {
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        });
    }, []);

    // -------------------------------------------------------------------------
    // Helper: Create optimistic message
    // -------------------------------------------------------------------------
    const createOptimisticMessage = useCallback(
        (content: string, tempId: string): ChatMessage =>
        ({
            id: tempId,
            content,
            chatId: chatId || "",
            senderId: currentUser?.id || "",
            receiverId: "",
            createdAt: new Date().toISOString(),
            sender: {
                id: currentUser?.id || "",
                username: currentUser?.username || "",
                avatarUrl: currentUser?.avatarUrl || "",
                name: currentUser?.name || "",
            },
            isRead: false,
            status: "sending",
            tempId,
        } as ChatMessage),
        [chatId, currentUser]
    );

    // -------------------------------------------------------------------------
    // Effect 1: Load initial messages from DB (once per chatId)
    // -------------------------------------------------------------------------
    useEffect(() => {
        if (!messagesData?.data || !chatId) return;
        if (messagesInitialized.current === chatId) return;

        messagesInitialized.current = chatId;

        // Sort messages by createdAt (newest first for flex-col-reverse display)
        const sortedMessages = [...messagesData.data].sort(
            (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        setMessages(sortedMessages);
        scrollToBottom();
    }, [messagesData, chatId, scrollToBottom]);

    // -------------------------------------------------------------------------
    // Effect 2: Socket.IO connection management
    // -------------------------------------------------------------------------
    useEffect(() => {
        if (!chatId || !token) return;

        // Create socket connection
        const socket = io(`${import.meta.env.VITE_API_URL}/api/v1/message`, {
            query: { chatId },
            auth: { token },
            withCredentials: true,
            transports: ["websocket", "polling"],
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
        });

        socketRef.current = socket;

        // --- Event Handlers ---

        socket.on("connect", () => {
            console.log("✅ Socket connected to chat:", chatId);
            isConnectedRef.current = true;
            setIsConnected(true);
            setError(null);

            // Send any pending messages that were waiting for connection
            pendingMessages.current.forEach((msg, tempId) => {
                sendViaSocket(msg.content, tempId);
            });
        });

        socket.on("disconnect", () => {
            console.log("❌ Socket disconnected");
            isConnectedRef.current = false;
            setIsConnected(false);
        });

        socket.on("connect_error", (err) => {
            console.error("Socket connection error:", err.message);
            isConnectedRef.current = false;
            setIsConnected(false);
            setError("Connection failed. Retrying...");
        });

        socket.on("newMessage", (response) => {
            const messageData = response?.data || response;

            if (!messageData?.id) {
                console.error("Invalid message received:", response);
                return;
            }

            setMessages((prev) => {
                // Remove matching pending/temp message
                const filtered = prev.filter((m) => {
                    // Remove temp message with same content (our optimistic update)
                    if (m.tempId && m.content === messageData.content) {
                        pendingMessages.current.delete(m.tempId);
                        return false;
                    }
                    return true;
                });

                // Check if already exists
                if (filtered.some((m) => m.id === messageData.id)) {
                    return filtered;
                }

                // Add new message at the beginning (newest first)
                return [messageData, ...filtered];
            });

            scrollToBottom();
        });

        socket.on("error", (err) => {
            console.error("Socket error:", err);
            setError(err?.message || "An error occurred");
        });

        // Cleanup
        return () => {
            socket.disconnect();
            socketRef.current = null;
            isConnectedRef.current = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chatId, token, scrollToBottom]);

    // -------------------------------------------------------------------------
    // Helper: Send message via socket
    // -------------------------------------------------------------------------
    const sendViaSocket = useCallback(
        (content: string, tempId: string) => {
            const socket = socketRef.current;
            if (!socket || !chatId) return;

            socket.emit(
                "createMessage",
                { content, chatId, files: [] },
                (response: { success: boolean; error?: string }) => {
                    if (!response?.success) {
                        // Mark message as failed
                        setMessages((prev) =>
                            prev.map((m) =>
                                m.tempId === tempId ? { ...m, status: "failed" as const } : m
                            )
                        );
                        pendingMessages.current.delete(tempId);
                    } else {
                        // Mark as sent (will be replaced when real message arrives)
                        setMessages((prev) =>
                            prev.map((m) =>
                                m.tempId === tempId ? { ...m, status: "sent" as const } : m
                            )
                        );
                    }
                }
            );
        },
        [chatId]
    );

    // -------------------------------------------------------------------------
    // Action: Send Message
    // -------------------------------------------------------------------------
    const sendMessage = useCallback(
        (content: string) => {
            if (!content.trim()) return;
            if (!chatId) {
                setError("Chat not initialized");
                return;
            }

            const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
            const optimisticMessage = createOptimisticMessage(content, tempId);

            // Add optimistic message immediately
            setMessages((prev) => [optimisticMessage, ...prev]);
            scrollToBottom();

            // If socket is connected, send immediately
            if (isConnectedRef.current && socketRef.current) {
                sendViaSocket(content, tempId);
            } else {
                // Queue for sending when connected
                pendingMessages.current.set(tempId, optimisticMessage);

                // Timeout: remove if not sent within 30 seconds
                setTimeout(() => {
                    if (pendingMessages.current.has(tempId)) {
                        pendingMessages.current.delete(tempId);
                        setMessages((prev) =>
                            prev.map((m) =>
                                m.tempId === tempId ? { ...m, status: "failed" as const } : m
                            )
                        );
                    }
                }, 30000);
            }
        },
        [chatId, createOptimisticMessage, scrollToBottom, sendViaSocket]
    );

    // -------------------------------------------------------------------------
    // Return
    // -------------------------------------------------------------------------
    return {
        messages,
        isConnected,
        isLoading,
        error,
        sendMessage,
        bottomRef,
    };
}
