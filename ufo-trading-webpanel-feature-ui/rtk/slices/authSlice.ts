import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthStateData } from "../types";
import type { RootState } from "../store";

export interface AuthState {
    data: AuthStateData | null
}

const initialState: AuthState = {
    data: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuth: (state, action: PayloadAction<AuthStateData>) => {
            state.data = action.payload;
        },
        clearAuth: (state) => {
            state.data = null;
        },
        updateNewToken: (state, action: PayloadAction<Partial<Pick<AuthStateData, 'accessToken' | 'refreshToken'>>>) => {
            if (!state.data) return;
            state.data = { ...state.data, ...action.payload };
        },
    },
});

export default authSlice.reducer;
export const { setAuth, clearAuth, updateNewToken } = authSlice.actions;
export const selectAuth = (state: RootState) => state.auth.data;
export const selectAccessToken = (state: RootState) => state.auth.data?.accessToken ?? null;