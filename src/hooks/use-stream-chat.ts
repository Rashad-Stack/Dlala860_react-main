// import { useAppDispatch, useAppSelector } from "@/hooks";
// import {
//   decrementUnreadCount,
//   incrementUnreadCount,
//   setActiveChannel,
//   setTypingUsers,
//   setUnreadCount,
// } from "@/store/slices/chat.slice";
// import { useCallback, useEffect, useRef } from "react";
// import type { Channel, Event, StreamChat } from "stream-chat";

// export const useStreamChat = (client: StreamChat | null) => {
//   const dispatch = useAppDispatch();
//   const { unreadCount, typingUsers } = useAppSelector((state) => state.chat);
//   const eventListenersRef = useRef<(() => void)[]>([]);

//   // Calculate total unread count
//   const calculateUnreadCount = useCallback(
//     async (streamClient: StreamChat) => {
//       try {
//         const userId = streamClient.userID;
//         if (!userId) return;

//         const filters = { members: { $in: [userId] }, type: "messaging" };
//         const channels = await streamClient.queryChannels(filters, {
//           last_message_at: -1,
//         });

//         const total = channels.reduce((sum, channel) => {
//           return sum + (channel.countUnread() || 0);
//         }, 0);

//         dispatch(setUnreadCount(total));
//       } catch (error) {
//         console.error("Error calculating unread count:", error);
//       }
//     },
//     [dispatch],
//   );

//   // Setup event listeners
//   useEffect(() => {
//     if (!client) return;

//     // New message event
//     const unsubscribeNewMessage = client.on("message.new", (event: Event) => {
//       const currentUserId = client.userID;

//       // Only increment if message is from another user
//       if (event.user?.id !== currentUserId) {
//         dispatch(incrementUnreadCount());
//       }
//     });

//     // Message read event
//     const unsubscribeMessageRead = client.on("message.read", (event: Event) => {
//       if (
//         event.user?.id === client.userID &&
//         event.total_unread_count !== undefined
//       ) {
//         dispatch(setUnreadCount(event.total_unread_count));
//       }
//     });

//     // Typing start event
//     const unsubscribeTypingStart = client.on("typing.start", (event: Event) => {
//       if (
//         event.channel_id &&
//         event.user?.name &&
//         event.user.id !== client.userID
//       ) {
//         const channelId = event.channel_id;
//         const userName = event.user.name;

//         dispatch(
//           setTypingUsers({
//             channelId,
//             users: [userName],
//           }),
//         );
//       }
//     });

//     // Typing stop event
//     const unsubscribeTypingStop = client.on("typing.stop", (event: Event) => {
//       if (event.channel_id) {
//         dispatch(
//           setTypingUsers({
//             channelId: event.channel_id,
//             users: [],
//           }),
//         );
//       }
//     });

//     // Store cleanup functions
//     eventListenersRef.current = [
//       unsubscribeNewMessage,
//       unsubscribeMessageRead,
//       unsubscribeTypingStart,
//       unsubscribeTypingStop,
//     ];

//     // Initial unread count
//     calculateUnreadCount(client);

//     // Cleanup
//     return () => {
//       eventListenersRef.current.forEach((unsubscribe) => unsubscribe());
//     };
//   }, [client, dispatch, calculateUnreadCount]);

//   const createChannel = useCallback(
//     async (participantId: string) => {
//       if (!client || !client.userID) return null;

//       try {
//         const userId = client.userID;
//         const channelId = createChannelId(userId, participantId);

//         const channel = client.channel("messaging", channelId, {
//           members: [userId, participantId],
//           created_by_id: userId,
//         });

//         await channel.watch();
//         dispatch(setActiveChannel(channel));
//         return channel;
//       } catch (error) {
//         console.error("Error creating channel:", error);
//         return null;
//       }
//     },
//     [client, dispatch],
//   );

//   const sendMessage = useCallback(
//     async (channel: Channel, text: string, attachments?: any[]) => {
//       try {
//         await channel.sendMessage({
//           text,
//           attachments: attachments || [],
//         });
//       } catch (error) {
//         console.error("Error sending message:", error);
//         throw error;
//       }
//     },
//     [],
//   );

//   const markChannelAsRead = useCallback(
//     async (channel: Channel) => {
//       try {
//         await channel.markRead();
//         const unreadCount = channel.countUnread();
//         if (unreadCount > 0) {
//           dispatch(decrementUnreadCount(unreadCount));
//         }
//       } catch (error) {
//         console.error("Error marking channel as read:", error);
//       }
//     },
//     [dispatch],
//   );

//   return {
//     unreadCount,
//     typingUsers,
//     createChannel,
//     sendMessage,
//     markChannelAsRead,
//     calculateUnreadCount: () => client && calculateUnreadCount(client),
//   };
// };

// // Helper function
// function createChannelId(id1: string, id2: string): string {
//   const sorted = [id1, id2].sort();
//   const str = sorted.join("");
//   let hash = 0;
//   for (let i = 0; i < str.length; i++) {
//     const char = str.charCodeAt(i);
//     hash = (hash << 5) - hash + char;
//     hash = hash & hash;
//   }
//   return `dm-${Math.abs(hash)}`;
// }
