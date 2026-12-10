
import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../api";
import type { ForgotPasswordRequest } from "../types";
import "./ForgotPasswordForm.css";

const ForgotPasswordForm = () => {
  const [form, setForm] = useState<ForgotPasswordRequest>({
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      await forgotPassword(form);

      setSuccess(
        "If an account exists with this email, password reset instructions will be sent."
      );
    } catch (err: unknown) {
      setError(
        "Unable to process your request. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-heading">
        <span className="forgot-password-subtitle">
          ACCOUNT RECOVERY
        </span>

        <h2>Forgot your password?</h2>

        <p>
          Enter your email address and we'll send you instructions
          to reset your password.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="forgot-password-form"
      >
        <div className="form-group">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) =>
              setForm({ email: e.target.value })
            }
            autoComplete="email"
            required
          />
        </div>

        {error && (
          <div className="forgot-password-error">
            {error}
          </div>
        )}

        {success && (
          <div className="forgot-password-success">
            {success}
          </div>
        )}

        <button
          type="submit"
          className="forgot-password-button"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send reset instructions"}
        </button>
      </form>

      <div className="forgot-password-login">
        <Link to="/login">← Back to sign in</Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
