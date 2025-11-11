// src/utils/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  showAuthForm: false,
  isLoginMode: true, // true = login, false = register
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    openAuthForm: (state, action) => {
      state.showAuthForm = true;
      state.isLoginMode = action.payload?.isLoginMode ?? true;
    },
    closeAuthForm: (state) => {
      state.showAuthForm = false;
    },
    setLoginMode: (state, action) => {
      state.isLoginMode = action.payload;
    },
  },
});

export const { openAuthForm, closeAuthForm, setLoginMode } = authSlice.actions;
export default authSlice.reducer;
