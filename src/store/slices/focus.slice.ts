import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FocusState {
    focusTime: number; // in minutes
    breakTime: number; // in minutes
    totalFocusSeconds: number; // accumulated total seconds
    currentSessionSeconds: number; // seconds spent in current focus session
    timeLeft: number; // seconds left in current timer
    isActive: boolean;
    isBreak: boolean;
    adjustingType: "focus" | "break" | null;
}

const initialState: FocusState = {
    focusTime: 20,
    breakTime: 5,
    totalFocusSeconds: 0,
    currentSessionSeconds: 0,
    timeLeft: 20 * 60,
    isActive: true, // Start automatically as requested
    isBreak: false,
    adjustingType: null,
};

const focusSlice = createSlice({
    name: "focus",
    initialState,
    reducers: {
        setFocusTime: (state, action: PayloadAction<number>) => {
            state.focusTime = Math.max(1, action.payload);
            if (!state.isActive && !state.isBreak) {
                state.timeLeft = state.focusTime * 60;
            }
        },
        setBreakTime: (state, action: PayloadAction<number>) => {
            state.breakTime = Math.max(1, action.payload);
            if (!state.isActive && state.isBreak) {
                state.timeLeft = state.breakTime * 60;
            }
        },
        startSession: (state) => {
            state.isActive = true;
        },
        pauseSession: (state) => {
            state.isActive = false;
        },
        stopSession: (state) => {
            // When stopping a Focus session, add currentSessionSeconds to totalFocusSeconds
            if (!state.isBreak) {
                state.totalFocusSeconds += state.currentSessionSeconds;
            }
            state.isActive = false;
            state.isBreak = false;
            state.currentSessionSeconds = 0;
            state.timeLeft = state.focusTime * 60;
        },
        tick: (state) => {
            if (state.isActive && state.timeLeft > 0) {
                state.timeLeft -= 1;
                if (!state.isBreak) {
                    state.currentSessionSeconds += 1;
                }
            }
        },
        completeSession: (state) => {
            if (!state.isBreak) {
                state.totalFocusSeconds += state.currentSessionSeconds;
                state.currentSessionSeconds = 0;
                state.isBreak = true;
                state.timeLeft = state.breakTime * 60;
            } else {
                state.isBreak = false;
                state.timeLeft = state.focusTime * 60;
            }
            // Keep isActive true so the next phase starts automatically
            state.isActive = true;
        },
        // Useful for when user leaves the room
        accumulateFinalTime: (state) => {
            if (state.isActive && !state.isBreak) {
                state.totalFocusSeconds += state.currentSessionSeconds;
                state.currentSessionSeconds = 0;
                state.isActive = false;
            }
        },
        setAdjustingType: (state, action: PayloadAction<"focus" | "break" | null>) => {
            state.adjustingType = action.payload;
        }
    },
});

export const {
    setFocusTime,
    setBreakTime,
    startSession,
    pauseSession,
    stopSession,
    tick,
    completeSession,
    accumulateFinalTime,
    setAdjustingType
} = focusSlice.actions;

export default focusSlice.reducer;
