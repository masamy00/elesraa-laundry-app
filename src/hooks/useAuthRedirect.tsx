import { useNavigation } from "@react-navigation/native";
import { CommonActions } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { logout } from "@/store/slices/User";

/**
 * A custom hook for redirecting to the Auth stack
 * @param shouldLogout - Whether to log the user out when redirecting (default: true)
 * @returns An object with redirect functions
 */
export function useAuthRedirect(shouldLogout = true) {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  /**
   * Redirects to the Auth stack and optionally logs the user out
   * @param screenName - Optional specific screen in Auth stack to navigate to
   */
  const redirectToAuth = (screenName?: string) => {
    // Logout user if needed
    if (shouldLogout) {
      dispatch(logout());
    }

    // Reset navigation to Auth stack
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: "Auth",
            ...(screenName && { params: { screen: screenName } }),
          },
        ],
      })
    );
  };

  /**
   * Redirects to the Login screen
   */
  const redirectToLogin = () => {
    redirectToAuth("Login");
  };

  return {
    redirectToAuth,
    redirectToLogin,
  };
}
