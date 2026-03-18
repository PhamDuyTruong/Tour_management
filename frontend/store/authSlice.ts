import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  username: string | null;
}

const initialState: AuthState = {
  token: null,
  username: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: { payload: { token: string; username: string } }) => {
      state.token = action.payload.token;
      state.username = action.payload.username;
      if (typeof window !== "undefined") {
        localStorage.setItem("tour_auth_token", action.payload.token);
        localStorage.setItem("tour_username", action.payload.username);
      }
    },
    logout: (state) => {
      state.token = null;
      state.username = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("tour_auth_token");
        localStorage.removeItem("tour_username");
      }
    },
    rehydrateFromStorage: (state) => {
      if (typeof window === "undefined") return;
      const token = localStorage.getItem("tour_auth_token");
      const username = localStorage.getItem("tour_username");
      if (token && username) {
        state.token = token;
        state.username = username;
      }
    },
  },
});

export const { setCredentials, logout, rehydrateFromStorage } = authSlice.actions;
export default authSlice.reducer;
