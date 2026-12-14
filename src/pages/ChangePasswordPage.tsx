import { useState } from "react";
import { Link } from "react-router-dom";
import "./PasswordPages.css";
import type { ChangePasswordRequest } from "../features/auth/types";
import { changePassword } from "../features/auth/api";

const ChangePasswordPage = () => {
  const [form, setForm] = useState<ChangePasswordRequest>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.newPassword !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await changePassword(form);

      setSuccess("Password changed successfully!");

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to change password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="password-page">
      <div className="password-card">
        <div className="password-icon">
          <span>🔒</span>
        </div>

        <h2>Change Password</h2>
        <p className="password-description">
          Update your password to keep your account secure.
        </p>

        <form onSubmit={handleSubmit}>
          {[
            { name: "currentPassword", label: "Current Password" },
            { name: "newPassword", label: "New Password" },
            { name: "confirmPassword", label: "Confirm New Password" },
          ].map((field) => (
            <div className="password-field" key={field.name}>
              <label>{field.label}</label>

              <div className="password-input-wrapper">
                <input
                  type={show ? "text" : "password"}
                  name={field.name}
                  value={form[field.name as keyof ChangePasswordRequest]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [field.name]: e.target.value,
                    })
                  }
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  required
                />

                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShow(!show)}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            </div>
          ))}

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
