import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authStore } from "../../stores/AuthStore";

export const ForgotPasswordPage = observer(() => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  useEffect(() => {
    authStore.clearMessages();

    return () => {
      authStore.clearMessages();
    };
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    authStore.clearMessages();

    const success = await authStore.sendOtp(email);

    if (success) {
      window.setTimeout(() => {
        authStore.clearMessages();
        navigate("/otp", { replace: true });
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
          <h1>Reset access safely</h1>
          <p>
            Enter your registered email address and continue with OTP
            verification in the next step.
          </p>
        </div>

        <p className="auth-left-note">Mock OTP code: 123456</p>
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

          <h2>Forgot Password?</h2>
          <p>
            Enter your email address. We will send OTP code for verification in
            the next step.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group icon-input-group">
              <span className="input-icon">✉</span>
              <input
                type="email"
                value={email}
                placeholder="Email Address"
                onChange={(event) => {
                  setEmail(event.target.value);
                  authStore.clearMessages();
                }}
              />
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
              disabled={authStore.isLoading || !email.trim()}
            >
              {authStore.isLoading ? "Sending..." : "Send OTP"}
            </button>
          </form>

          <div className="auth-bottom-text">
            <span>Remember password?</span>
            <button
              type="button"
              className="auth-text-button"
              onClick={() => {
                authStore.clearMessages();
                navigate("/login", { replace: true });
              }}
            >
              Login
            </button>
          </div>
        </div>
      </section>
    </div>
  );
});