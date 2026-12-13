import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

const GoogleLoginButton = () => {
  const handleGoogleLogin = async (
    credentialResponse: {
      credential?: string;
    }
  ) => {
    try {
      const idToken = credentialResponse.credential;

      if (!idToken) {
        throw new Error("Google ID token not found");
      }

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/google`,
        {
          idToken,
        }
      );

      const result = response.data;

      // Adapt this to your existing AuthContext
      // and LoginResponseDto structure.
      console.log("Login successful:", result);

    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  return (
    <GoogleLogin
      onSuccess={handleGoogleLogin}
      onError={() => {
        console.error("Google Login Failed");
      }}
    />
  );
};

export default GoogleLoginButton;