import {
  createSlice,
  type PayloadAction,
  type WritableDraft,
} from "@reduxjs/toolkit";
import type { Call } from "@stream-io/video-react-sdk";

interface RoomState {
  currentCall: Call | null;
  currentRoomId: string | null;
  isLoading: boolean;
  isJoined: boolean;
  hasLeft: boolean;
  showLeaveConfirmDialog: boolean;
  shouldBlockNavigation: boolean;
  error: string | null;
}

const initialState: RoomState = {
  currentCall: null,
  currentRoomId: null,
  isLoading: false,
  isJoined: false,
  hasLeft: false,
  showLeaveConfirmDialog: false,
  shouldBlockNavigation: true,
  error: null,
};

const roomSlice = createSlice({
  name: "room",
  initialState,
  reducers: {
    setCurrentCall: (state, action: PayloadAction<Call | null>) => {
      state.currentCall = action.payload as WritableDraft<Call> | null; // Store reference
    },
    setCurrentRoomId: (state, action: PayloadAction<string | null>) => {
      state.currentRoomId = action.payload;
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setIsJoined: (state, action: PayloadAction<boolean>) => {
      state.isJoined = action.payload;
    },
    setHasLeft: (state, action: PayloadAction<boolean>) => {
      state.hasLeft = action.payload;
    },
    setShowLeaveConfirmDialog: (state, action: PayloadAction<boolean>) => {
      state.showLeaveConfirmDialog = action.payload;
    },
    setShouldBlockNavigation: (state, action: PayloadAction<boolean>) => {
      state.shouldBlockNavigation = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    joinRoomStart: (state, action: PayloadAction<string>) => {
      state.isLoading = true;
      state.currentRoomId = action.payload;
      state.error = null;
      state.hasLeft = false;
    },
    joinRoomSuccess: (state, action: PayloadAction<Call>) => {
      state.currentCall = action.payload as WritableDraft<Call> | null;
      state.isLoading = false;
      state.isJoined = true;
      state.shouldBlockNavigation = true;
    },
    joinRoomFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    leaveRoomStart: (state) => {
      state.hasLeft = true;
      state.shouldBlockNavigation = false;
    },
    leaveRoomSuccess: (state) => {
      state.currentCall = null;
      state.currentRoomId = null;
      state.isJoined = false;
      state.showLeaveConfirmDialog = false;
    },
    resetRoom: () => initialState,
  },
});

export const {
  setCurrentCall,
  setCurrentRoomId,
  setIsLoading,
  setIsJoined,
  setHasLeft,
  setShowLeaveConfirmDialog,
  setShouldBlockNavigation,
  setError,
  joinRoomStart,
  joinRoomSuccess,
  joinRoomFailure,
  leaveRoomStart,
  leaveRoomSuccess,
  resetRoom,
} = roomSlice.actions;

export default roomSlice.reducer;
