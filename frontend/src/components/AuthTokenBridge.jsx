import { useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import { setTokenGetter, clearTokenGetter } from "../api/client";

/**
 * When signed in, provides Clerk's getToken to the API client so
 * all requests include Authorization: Bearer <token>.
 */
export default function AuthTokenBridge() {
  const { getToken, isSignedIn } = useAuth();

  useEffect(() => {
    if (isSignedIn && getToken) {
      setTokenGetter(getToken);
    } else {
      clearTokenGetter();
    }
    return () => clearTokenGetter();
  }, [isSignedIn, getToken]);

  return null;
}
