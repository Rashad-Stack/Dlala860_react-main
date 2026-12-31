import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Type for active user (normalized format used in state)
export interface ActiveUser {
  id: string;
  email?: string;
  username?: string;
  name?: string;
  avatarUrl?: string;
}

// Type for activeUsers event from backend (friendship format)
export interface ActiveFriendFromBackend {
  id: string; // friendship id
  status: string;
  friend: {
    id: string;
    email?: string;
    username?: string;
    name?: string;
    avatarUrl?: string;
  };
}

// Type for userOnline/userOffline events from backend
export interface UserOnlineFromBackend {
  id: string;
  email?: string;
  username?: string;
  name?: string;
  avatarUrl?: string;
}

interface ActiveFriendsState {
  users: Record<string, ActiveUser>;
  isConnected: boolean;
  connectionStatus: string;
  currentUserId: string | null;
}

const initialState: ActiveFriendsState = {
  users: {},
  isConnected: false,
  connectionStatus: "Disconnected",
  currentUserId: null,
};

const activeFriendsSlice = createSlice({
  name: "activeFriends",
  initialState,
  reducers: {
    setConnected(state, action: PayloadAction<{ userId?: string }>) {
      state.isConnected = true;
      state.connectionStatus = "Connected";
      if (action.payload.userId) {
        state.currentUserId = action.payload.userId;
      }
    },
    setDisconnected(state) {
      state.isConnected = false;
      state.connectionStatus = "Disconnected";
    },
    setConnectionStatus(state, action: PayloadAction<string>) {
      state.connectionStatus = action.payload;
    },
    // Handle activeUsers event (array of friendships with friend data)
    setActiveUsers(state, action: PayloadAction<ActiveFriendFromBackend[]>) {
      state.users = {};
      action.payload.forEach((friendship) => {
        // Extract the friend from the friendship and store by friend's id
        const friend = friendship.friend;
        state.users[friend.id] = {
          id: friend.id,
          email: friend.email,
          username: friend.username,
          name: friend.name,
          avatarUrl: friend.avatarUrl,
        };
      });
    },
    // Handle userOnline event (direct user data)
    addActiveUser(state, action: PayloadAction<UserOnlineFromBackend>) {
      const user = action.payload;
      state.users[user.id] = {
        id: user.id,
        email: user.email,
        username: user.username,
        name: user.name,
        avatarUrl: user.avatarUrl,
      };
    },
    removeActiveUser(state, action: PayloadAction<string>) {
      delete state.users[action.payload];
    },
    clearActiveUsers(state) {
      state.users = {};
    },
  },
});

export const {
  setConnected,
  setDisconnected,
  setConnectionStatus,
  setActiveUsers,
  addActiveUser,
  removeActiveUser,
  clearActiveUsers,
} = activeFriendsSlice.actions;

export default activeFriendsSlice.reducer;
