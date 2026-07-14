import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counter/counter.slice";
import postSlice from "./post/post.slice";
import userReducer from "./user/user.slice";
import appReducer from "./app/app.slice";
export const store = configureStore({
  reducer: {
    counter: counterSlice,
    posts: postSlice,
    users: userReducer,
    appMode: appReducer,
  },
});
