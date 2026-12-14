
import { useState } from "react";
import type { ChangePasswordRequest } from "../types";

interface Props {
  onSubmit: (data: ChangePasswordRequest) => Promise<void>;
  loading: boolean;
  error: string | null;
  success: string | null;
}

const ChangePasswordForm = ({
  onSubmit,
  loading,
  error,
  success,
}: Props) => {
  const [form, setForm] = useState<ChangePasswordRequest>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      return;
    }

    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Change Password</h2>
      <p>Update your account password.</p>

      <div>
        <label>Current Password</label>
        <input
          type="password"
          name="currentPassword"
          value={form.currentPassword}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>New Password</label>
        <input
          type="password"
          name="newPassword"
          value={form.newPassword}
          onChange={handleChange}
          required
          minLength={8}
        />
      </div>

      <div>
        <label>Confirm New Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          minLength={8}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      {success && (
        <p className="success-message">{success}</p>
      )}

      <button type="submit" disabled={loading}>
        {loading ? "Updating..." : "Update Password"}
      </button>
    </form>
  );
};

export default ChangePasswordForm;
