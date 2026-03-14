// customBaseQuery.ts
import {
  BaseQueryApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { RootState } from "@/store";
import { logout } from "@/store/slices/User";
import config from "@/constants";
import { Alert } from "react-native";
import { navigate } from "@/utils/navigation";

const baseQuery = fetchBaseQuery({
  baseUrl: config.BACKEND_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).user.token;
    headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `${token}`);
    return headers;
  },
});

interface ErrorResponse {
  detail?: string;
}

export const customBaseQueryWithAuthHandling = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: {}
) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const errorData = result.error.data as ErrorResponse;

    switch (errorData?.detail) {
      case "Not authenticated":
        console.warn("🔐 Not Authenticated");
        api.dispatch(logout());
        navigate("Auth");
        break;

      case "Token expired":
        console.warn("🔐 Token expired");
        api.dispatch(logout());
        navigate("Auth");
        break;

      case "Invalid credentials":
        console.warn("🔐 Invalid credentials");
        Alert.alert(
          "Invalid credentials",
          "Please use the correct phone number and password."
        );
        break;

      default:
        console.warn("Unhandled 401 error:", errorData);
        break;
    }
  }
  return result;
};
