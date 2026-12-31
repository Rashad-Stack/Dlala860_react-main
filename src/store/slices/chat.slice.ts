import {
  createSlice,
  type PayloadAction,
  type WritableDraft,
} from "@reduxjs/toolkit";
import type { Channel } from "stream-chat";

interface ChatState {
  activeChannel: Channel | null;
  unreadCount: number;
  typingUsers: Record<string, string[]>;
  onlineUsers: string[];
}

const initialState: ChatState = {
  activeChannel: null,
  unreadCount: 0,
  typingUsers: {},
  onlineUsers: [],
};

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveChannel: (state, action: PayloadAction<Channel | null>) => {
      state.activeChannel = action.payload as WritableDraft<Channel> | null;
    },
    setUnreadCount: (state, action: PayloadAction<number>) => {
      state.unreadCount = action.payload;
    },
    incrementUnreadCount: (state) => {
      state.unreadCount += 1;
    },
    decrementUnreadCount: (state, action: PayloadAction<number>) => {
      state.unreadCount = Math.max(0, state.unreadCount - action.payload);
    },
    setTypingUsers: (
      state,
      action: PayloadAction<{ channelId: string; users: string[] }>,
    ) => {
      state.typingUsers[action.payload.channelId] = action.payload.users;
    },
    clearTypingUsers: (state, action: PayloadAction<string>) => {
      delete state.typingUsers[action.payload];
    },
    setOnlineUsers: (state, action: PayloadAction<string[]>) => {
      state.onlineUsers = action.payload;
    },
    resetChat: (state) => {
      state.activeChannel = null;
      state.unreadCount = 0;
      state.typingUsers = {};
      state.onlineUsers = [];
    },
  },
});

export const {
  setActiveChannel,
  setUnreadCount,
  incrementUnreadCount,
  decrementUnreadCount,
  setTypingUsers,
  clearTypingUsers,
  setOnlineUsers,
  resetChat,
} = chatSlice.actions;

export default chatSlice.reducer;
