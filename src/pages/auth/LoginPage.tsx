import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authStore } from "../../stores/AuthStore";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6.5h16v11H4v-11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="m4.8 7.2 7.2 5.4 7.2-5.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="5.5"
        y="10"
        width="13"
        height="10"
        rx="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M8.5 10V7.6a3.5 3.5 0 0 1 7 0V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="12" cy="15" r="1.1" fill="currentColor" />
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
      <path
        d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M12 13.15a1.15 1.15 0 1 0 0-2.3 1.15 1.15 0 0 0 0 2.3Z"
        fill="currentColor"
        stroke="none"
      />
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

      <path
        d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />

      <path
        d="M12 13.15a1.15 1.15 0 1 0 0-2.3 1.15 1.15 0 0 0 0 2.3Z"
        fill="currentColor"
        stroke="none"
      />

      <path
        d="M3 3l18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const LoginPage = observer(() => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const success = await authStore.login({
      email,
      password,
    });

    if (success) {
      navigate("/home");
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
          <h1>Welcome to Cardly</h1>
          <p>
            Scan, review, and manage business card contacts from mobile and web
            in one connected workspace.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span>✓</span> Mobile card scan sync
            </div>
            <div className="auth-feature-item">
              <span>✓</span> Business contact management
            </div>
            <div className="auth-feature-item">
              <span>✓</span> Web review dashboard
            </div>
          </div>
        </div>

        <p className="auth-left-note">
          Demo account: demo@cardly.com / Password@123
        </p>
      </section>

      <section className="auth-right">
        <div className="auth-card auth-mobile-form">
          <h2>Sign In</h2>
          <p>Enter your information below</p>

          <div className="auth-divider">
            <span />
            <em>Or login with</em>
            <span />
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group icon-input-group">
              <span className="input-icon">
                <MailIcon />
              </span>

              <input
                type="email"
                value={email}
                placeholder="Email Address"
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="form-group icon-input-group password-input-group">
              <span className="input-icon">
                <LockIcon />
              </span>

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="Password"
                onChange={(event) => setPassword(event.target.value)}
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

            <div className="forgot-row">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            {authStore.error && <div className="form-error">{authStore.error}</div>}

            <button
              type="submit"
              className="primary-button auth-main-button"
              disabled={authStore.isLoading || !email || !password}
            >
              {authStore.isLoading ? "Signing In..." : "Login"}
            </button>
          </form>

          <div className="auth-bottom-text">
            <span>Don't have an account?</span>
            <Link to="/register">Register Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
});