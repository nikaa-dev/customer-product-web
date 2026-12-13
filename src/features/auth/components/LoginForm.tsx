import { useState } from "react";
import { login } from "../api";
import type { LoginRequest } from "../types";
import "./LoginForm.css";
import GoogleLoginButton from "../components/GoogleLoginButton";
const LoginForm = () => {
  const [form, setForm] = useState<LoginRequest>({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await login(form);

      if (!response.isSuccess) {
        const authError = response.errors?.[0];

        setError(authError?.message ?? "Registration failed");
        return;
      }
      localStorage.setItem("accessToken", response.value!.accessToken);

      // Redirect after successful login.
      window.location.href = "/";
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-heading">
        <span className="login-subtitle">WELCOME BACK</span>

        <h2>Sign in to your account</h2>

        <p>Enter your details to access your account.</p>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="form-group">
          <div className="password-label">
            <label htmlFor="password">Password</label>

            <a href="/forgot-password">Forgot password?</a>
          </div>

          <div className="password-input">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="show-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {error && <div className="login-error">{error}</div>}

        <button type="submit" className="login-button" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="login-register">
        Don't have an account?
        <a href="/register"> Create account</a>
      </div>

      <div className="my-4 text-center">
        <span>Or continue with</span>
      </div>

      <GoogleLoginButton />
    </div>
  );
};

export default LoginForm;
