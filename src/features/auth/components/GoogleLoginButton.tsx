import { GoogleLogin } from "@react-oauth/google";
import { googleLogin } from "../api";
import { useState } from "react";
import type { GoogleLoginRequest } from "../types";

const GoogleLoginButton = () => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async (credentialResponse: {
    credential?: string;
  }) => {
    try {
      setError("");
      setLoading(true);

      const token = credentialResponse.credential;

      const request: GoogleLoginRequest = {
        idToken: token!,
      };

      if (!request.idToken) {
        throw new Error("Google ID token not found.");
      }

      const response = await googleLogin(request);

      if (!response.isSuccess || !response.value) {
        const authError = response.errors?.[0];

        setError(authError?.message ?? "Google login failed.");
        return;
      }

      // Save application JWT
      localStorage.setItem("accessToken", response.value.accessToken);

      // Redirect after successful login
      window.location.href = "/";
    } catch (err: any) {
      console.error("Google login failed:", err);

      setError(
        err.response?.data?.message ??
          err.message ??
          "Google authentication failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <GoogleLogin
        onSuccess={handleGoogleLogin}
        onError={() => {
          setError("Google authentication failed.");
        }}
      />

      {loading && <p>Signing in with Google...</p>}

      {error && <div className="login-error">{error}</div>}
    </div>
  );
};

export default GoogleLoginButton;
