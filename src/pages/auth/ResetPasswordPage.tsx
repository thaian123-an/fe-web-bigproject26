import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authStore } from "../../stores/AuthStore";

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="5"
        y="10"
        width="14"
        height="10"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M8 10V7a4 4 0 0 1 8 0v3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
      <path
        d="M4 4l16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const ResetPasswordPage = observer(() => {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    authStore.clearMessages();

    return () => {
      authStore.clearMessages();
    };
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    authStore.clearMessages();

    const success = await authStore.resetPassword({
      password,
      confirmPassword,
    });

    if (success) {
      window.setTimeout(() => {
        authStore.clearMessages();
        navigate("/login", { replace: true });
      }, 500);
    }
  };

  return (
    <div className="auth-page auth-cardly-page">
      <section className="auth-left auth-left-visible">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 12h3.2l2-4.6 3.3 9.2 2.2-5.2H20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span>Cardly</span>
        </div>

        <div className="auth-left-content">
          <h1>Set a new password</h1>
          <p>
            Use a strong password with uppercase, digit, special character, and
            no spaces.
          </p>
        </div>

        <p className="auth-left-note">After reset, you will return to Login.</p>
      </section>

      <section className="auth-right">
        <div className="auth-card auth-mobile-form">
          <button
            type="button"
            className="auth-back-button"
            onClick={() => {
              authStore.clearMessages();
              navigate("/login", { replace: true });
            }}
          >
            ←
          </button>

          <h2>Reset Password</h2>
          <p>Create a new password for your Cardly account.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group icon-input-group password-input-group">
              <span className="input-icon">
                <LockIcon />
              </span>

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="New Password"
                onChange={(event) => {
                  setPassword(event.target.value);
                  authStore.clearMessages();
                }}
              />

              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeIcon /> : <EyeOffIcon />}
              </button>
            </div>

            <div className="form-group icon-input-group password-input-group">
              <span className="input-icon">
                <LockIcon />
              </span>

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                placeholder="Confirm Password"
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  authStore.clearMessages();
                }}
              />

              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword((current) => !current)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? <EyeIcon /> : <EyeOffIcon />}
              </button>
            </div>

            {authStore.error && (
              <div className="form-error">{authStore.error}</div>
            )}

            {authStore.success && (
              <div className="form-success">{authStore.success}</div>
            )}

            <button
              type="submit"
              className="primary-button auth-main-button"
              disabled={
                authStore.isLoading ||
                !password.trim() ||
                !confirmPassword.trim()
              }
            >
              {authStore.isLoading ? "Resetting..." : "Reset Password"}
            </button>
          </form>

          <div className="auth-bottom-text auth-bottom-separated">
            <Link to="/login" onClick={() => authStore.clearMessages()}>
              Back to login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
});