import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authStore } from "../../stores/AuthStore";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="7.8"
        r="3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M5.6 20c.7-3.7 3-5.6 6.4-5.6s5.7 1.9 6.4 5.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.2 4.8 9.6 10l-2 1.2c1.1 2.3 2.9 4.1 5.2 5.2l1.2-2 5.2 2.4-.7 3.1c-.2.7-.8 1.1-1.5 1C9.9 20.2 3.8 14.1 3.1 6.8c-.1-.7.3-1.3 1-1.5l3.1-.5Z"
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
      <circle
        cx="12"
        cy="12"
        r="3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" />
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

export const RegisterPage = observer(() => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const canSubmit =
    name.trim() &&
    email.trim() &&
    mobileNumber.trim() &&
    password &&
    confirmPassword;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const success = await authStore.register({
      name,
      email,
      mobileNumber,
      password,
      confirmPassword,
    });

    if (success) {
      setTimeout(() => {
        navigate("/login");
      }, 900);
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
          <h1>Create your workspace</h1>
          <p>
            Register a Cardly account to access scanned business card contacts
            and review extracted data later.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span>✓</span> Save scanned card contacts
            </div>
            <div className="auth-feature-item">
              <span>✓</span> Verify extracted information
            </div>
            <div className="auth-feature-item">
              <span>✓</span> Sync data from mobile
            </div>
          </div>
        </div>

        <p className="auth-left-note">
          This is a mock registration flow for demo.
        </p>
      </section>

      <section className="auth-right">
        <div className="auth-card auth-mobile-form">
          <h2>Sign Up</h2>
          <p>Enter your information below</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group icon-input-group">
              <span className="input-icon">
                <UserIcon />
              </span>

              <input
                value={name}
                placeholder="Name"
                onChange={(event) => setName(event.target.value)}
              />
            </div>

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

            <div className="form-group icon-input-group">
              <span className="input-icon">
                <PhoneIcon />
              </span>

              <input
                value={mobileNumber}
                placeholder="Mobile Number"
                onChange={(event) => setMobileNumber(event.target.value)}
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

            <div className="form-group icon-input-group password-input-group">
              <span className="input-icon">
                <LockIcon />
              </span>

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                placeholder="Confirm Password"
                onChange={(event) => setConfirmPassword(event.target.value)}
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

            {authStore.error && <div className="form-error">{authStore.error}</div>}

            {authStore.success && (
              <div className="form-success">{authStore.success}</div>
            )}

            <button
              type="submit"
              className="primary-button auth-main-button"
              disabled={authStore.isLoading || !canSubmit}
            >
              {authStore.isLoading ? "Registering..." : "Register"}
            </button>
          </form>

          <div className="auth-bottom-text">
            <span>Already a member?</span>
            <Link to="/login">Login</Link>
          </div>
        </div>
      </section>
    </div>
  );
});