import { combineReducers } from "@reduxjs/toolkit";
import { baseApi } from "./api";
import activeFriendsReducer from "./slices/activeFriends.slice";
import authReducer from "./slices/auth.slice";
import chatReducer from "./slices/chat.slice";
import focusReducer from "./slices/focus.slice";
import roomReducer from "./slices/room.slice";

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  room: roomReducer,
  chat: chatReducer,
  activeFriends: activeFriendsReducer,
  focus: focusReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
