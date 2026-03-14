import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserInfo } from "@/types";

interface UserState extends UserInfo {
  userId?: number;
  isStaff?: boolean;
  isDelivery?: boolean;
  token?: string;
  addresses?: { [key: string]: string }[];
  pushToken?: string;
}

const initialState: UserState = {};

const user = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {
      state.userId = action.payload.userId;
      state.phone = action.payload.phone;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.isStaff = action.payload.isStaff;
      state.isDelivery = action.payload.isDelivery;
      state.token = action.payload.token;
      state.pushToken = action.payload.pushToken;
    },
    logout: (state) => {
      state.userId = undefined;
      state.phone = undefined;
      state.firstName = undefined;
      state.lastName = undefined;
      state.isStaff = undefined;
      state.isDelivery = undefined;
      state.token = undefined;
      state.addresses = undefined;
      state.pushToken = undefined;
    },
    setPushToken: (state, action: PayloadAction<string | undefined>) => {
      state.pushToken = action.payload;
    },
  },
});

export const { login, logout, setPushToken } = user.actions;
export default user.reducer;
