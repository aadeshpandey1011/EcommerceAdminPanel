import { createSlice } from "@reduxjs/toolkit";

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    adminInfo: null,
    token: null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.adminInfo = action.payload.admin;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.adminInfo = null;
      state.token = null;
    },
  },
});

export const { loginSuccess, logout } = adminSlice.actions;
export default adminSlice.reducer;
