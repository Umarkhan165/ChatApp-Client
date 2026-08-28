import { createSlice } from "@reduxjs/toolkit";
import { adminLogin, adminLogout, getAdmin } from "../thunks/admin";
import toast from "react-hot-toast";

const initialState = {
  user: null,
  isAdmin: false,
  loader: true,
  adminLoader: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userExists: (state, action) => {
      state.user = action.payload;
      state.loader = false;
    },
    userNotExists: (state) => {
      state.user = null;
      state.loader = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(adminLogin.pending, (state) => {
        state.adminLoader = true;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.isAdmin = true;
        state.adminLoader = false;
        toast.success(action.payload);
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.isAdmin = false;
        state.adminLoader = false;
        toast.error(action.error.message);
      })
      .addCase(getAdmin.pending, (state) => {
        state.adminLoader = true;
      })
      .addCase(getAdmin.fulfilled, (state, action) => {
        if (action.payload) {
          state.isAdmin = true;
        } else {
          state.isAdmin = false;
        }
        state.adminLoader = false;
      })
      .addCase(getAdmin.rejected, (state) => {
        state.isAdmin = false;
        state.adminLoader = false;
      })
      .addCase(adminLogout.fulfilled, (state, action) => {
        state.isAdmin = false;
        toast.success(action.payload);
      })
      .addCase(adminLogout.rejected, (state, action) => {
        toast.error(action.error.message);
      });
  },
});

export default authSlice;
export const { userExists, userNotExists } = authSlice.actions;
