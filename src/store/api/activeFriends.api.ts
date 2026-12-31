import { config } from "@/config";
import type { RootState } from "@/store";
import { io, Socket } from "socket.io-client";
import { baseApi } from ".";
import {
  addActiveUser,
  removeActiveUser,
  setActiveUsers,
  setConnected,
  setConnectionStatus,
  setDisconnected,
  type ActiveFriendFromBackend,
  type UserOnlineFromBackend,
} from "../slices/activeFriends.slice";

// Socket instance reference (singleton)
let socketInstance: Socket | null = null;

export const activeFriendsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // This query manages the socket connection lifecycle
    activeFriendsSocket: builder.query<void, void>({
      queryFn: () => ({ data: undefined }),
      async onCacheEntryAdded(
        _,
        { cacheDataLoaded, cacheEntryRemoved, dispatch, getState },
      ) {
        let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

        const connect = () => {
          try {
            const state = getState() as RootState;
            const token = state.auth?.token;

            if (!token) {
              dispatch(setConnectionStatus("No authentication token"));
              return;
            }

            // Close existing connection if any
            if (socketInstance) {
              socketInstance.disconnect();
            }

            const baseUrl = config.apiUrl;

            socketInstance = io(`${baseUrl}/api/v1/active-friends`, {
              auth: { token },
              withCredentials: true,
              transports: ["websocket", "polling"],
            });

            // Connection established
            socketInstance.on("connect", () => {
              console.log("✅ Active friends socket connected");
              dispatch(setConnected({}));
            });

            // Connected with user info
            socketInstance.on("connected", (data: { userId: string }) => {
              console.log("👤 Connected as user:", data.userId);
              dispatch(setConnected({ userId: data.userId }));
            });

            // Receive initial list of active users (friendship format from backend)
            socketInstance.on(
              "activeUsers",
              (friends: ActiveFriendFromBackend[]) => {
                console.log(
                  "📋 Received active users:",
                  friends.length,
                  friends,
                );
                dispatch(setActiveUsers(friends));
              },
            );

            // User comes online (direct user format from backend)
            socketInstance.on("userOnline", (user: UserOnlineFromBackend) => {
              console.log("🟢 User came online:", user);
              dispatch(addActiveUser(user));
            });

            // User goes offline
            socketInstance.on("userOffline", (user: { id: string }) => {
              console.log("🔴 User went offline:", user);
              dispatch(removeActiveUser(user.id));
            });

            // Debug: Listen to all events
            socketInstance.onAny((eventName, ...args) => {
              console.log(`📨 Socket event [${eventName}]:`, args);
            });

            // Handle errors
            socketInstance.on("error", (error: { message: string }) => {
              console.error("❌ Socket error:", error);
              dispatch(setConnectionStatus(`Error: ${error.message}`));
            });

            // Handle disconnection
            socketInstance.on("disconnect", (reason) => {
              console.log("🔌 Socket disconnected:", reason);
              dispatch(setDisconnected());

              // Attempt to reconnect if not intentional disconnect
              if (reason !== "io client disconnect") {
                console.log("🔄 Attempting to reconnect in 5 seconds...");
                reconnectTimeout = setTimeout(() => {
                  connect();
                }, 5000);
              }
            });

            // Handle connection errors
            socketInstance.on("connect_error", (error) => {
              console.error("❌ Socket connection error:", error.message);
              dispatch(
                setConnectionStatus(`Connection error: ${error.message}`),
              );

              // Retry connection
              reconnectTimeout = setTimeout(() => {
                connect();
              }, 5000);
            });
          } catch (error) {
            console.error("💥 Socket Connection Error:", error);
            dispatch(setConnectionStatus("Connection failed"));
          }
        };

        try {
          await cacheDataLoaded;
          connect();
        } catch (error) {
          console.error("💥 Cache Entry Error:", error);
        }

        // Cleanup on cache entry removal
        await cacheEntryRemoved;
        console.log("🔴 Closing active friends socket connection");
        if (reconnectTimeout) {
          clearTimeout(reconnectTimeout);
        }
        if (socketInstance) {
          socketInstance.disconnect();
          socketInstance = null;
        }
        dispatch(setDisconnected());
      },
    }),
  }),
});

// Export the socket instance for potential direct use (e.g., sending messages)
export const getActiveFriendsSocket = () => socketInstance;

export const { useActiveFriendsSocketQuery } = activeFriendsApi;
