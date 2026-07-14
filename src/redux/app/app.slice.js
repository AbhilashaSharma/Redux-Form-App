import { createSlice } from "@reduxjs/toolkit";
const initialState = { mode: localStorage.getItem("mode") || "light" };
export const appSlice = createSlice({
  name: "appMode",
  initialState,
  reducers: {
    changeMode: (state, action) => {
      localStorage.setItem("mode", action.payload);
      state.mode = action.payload;
    },
  },
});

export const { changeMode } = appSlice.actions;
export default appSlice.reducer;
