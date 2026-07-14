import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import axios, { create } from "axios";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (userId, thunkAPI) => {
    const response = await axios.get("http://localhost:3000/users");

    return response.data;
  },
);

export const createUsers = createAsyncThunk(
  "users/createUsers",
  async (data, thunkAPI) => {
    const response = await axios.post("http://localhost:3000/users", data);

    thunkAPI.dispatch(fetchUsers());

    return response.data;
  },
);

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (data, thunkAPI) => {
    const response = await axios.put(`http://localhost:3000/users/${data.id}`, {
      name: data.name,
      email: data.email,
    });
    thunkAPI.dispatch(fetchUsers());

    return response.data;
  },
);

export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (userId) => {
    const response = await axios.get(`http://localhost:3000/users/${userId}`);

    return response.data;
  },
);

export const deleteUserById = createAsyncThunk(
  "users/deleteUserById",
  async (userId, thunkAPI) => {
    const response = await axios.delete(
      `http://localhost:3000/users/${userId}`,
    );
    thunkAPI.dispatch(fetchUsers());
    return response.data;
  },
);

const initialState = {
  user: {
    id: null,
    name: "",
    email: "",
  },
  data: [],
  isFetchLoading: false,
  error: null,
};
const userReducer = createSlice({
  name: "users",
  initialState,
  reducers: {
    changeName: (state, action) => {
      state.user.name = action.payload;
    },
    changeEmail: (state, action) => {
      state.user.email = action.payload;
    },
    resetUser: (state) => {
      state.user = {
        id: null,
        name: "",
        email: "",
      };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state, action) => {
      state.isFetchLoading = true;
      state.data = [];
      state.error = null;
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.isFetchLoading = false;
      state.data = action.payload;
      state.error = null;
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.isFetchLoading = false;
      state.data = [];
      state.error = action.error;
    });
    builder.addCase(createUsers.fulfilled, (state, action) => {
      state.data = action.payload;
    });
    builder.addCase(fetchUserById.fulfilled, (state, action) => {
      state.user.name = action.payload.name;
      state.user.email = action.payload.email;
      state.user.id = action.payload.id;
    });
  },
});
export const { changeName, changeEmail, resetUser } = userReducer.actions;
export default userReducer.reducer;
