import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
  email: string;
  username: string;
  isFirstLogin?: boolean;
  // Add any other properties your user object might have
  [key: string]: any; // Allow for other properties if 'any' was intended for flexibility
}

interface UserState {
  user: User | null;
  token: string | null;
}

const initialState: UserState = {
  user: null,
  token: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },

    // New action to update user profile data
    updateUserProfile: (state, action: PayloadAction<{ username: string; email: string }>) => {
      if (state.user) {
        state.user = {
          ...state.user,
          username: action.payload.username,
          email: action.payload.email,
        };
      }
    },

    markFirstLoginSeen: (state) => {
      if (state.user) {
        state.user.isFirstLogin = false;
      }
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { setUser, updateUserProfile, logout, markFirstLoginSeen } = userSlice.actions;
export default userSlice.reducer;