import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authStore } from "../../stores/AuthStore";

export const OtpPage = observer(() => {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(300);

  useEffect(() => {
    authStore.clearMessages();

    return () => {
      authStore.clearMessages();
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const minutesText = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secondsText = String(seconds % 60).padStart(2, "0");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    authStore.clearMessages();

    const success = await authStore.verifyOtp(otp);

    if (success) {
      window.setTimeout(() => {
        authStore.clearMessages();
        navigate("/reset-password", { replace: true });
      }, 500);
    }
  };

  const handleResend = async () => {
    if (!authStore.resetEmail) return;

    authStore.clearMessages();

    const success = await authStore.sendOtp(authStore.resetEmail);

    if (success) {
      setSeconds(300);
      setOtp("");

      window.setTimeout(() => {
        authStore.clearMessages();
      }, 2500);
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
          <h1>Verify OTP code</h1>
          <p>
            Enter the 6-digit code sent to your email. This demo uses code
            123456.
          </p>
        </div>

        <p className="auth-left-note">
          Code expires in {minutesText}:{secondsText}
        </p>
      </section>

      <section className="auth-right">
        <div className="auth-card auth-mobile-form">
          <button
            type="button"
            className="auth-back-button"
            onClick={() => {
              authStore.clearMessages();
              navigate("/forgot-password", { replace: true });
            }}
          >
            ←
          </button>

          <h2>OTP Verification</h2>
          <p>
            Code sent to{" "}
            <strong>{authStore.resetEmail || "your registered email"}</strong>
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group icon-input-group">
              <span className="input-icon">#</span>
              <input
                className="otp-input"
                value={otp}
                maxLength={6}
                placeholder="123456"
                onChange={(event) => {
                  setOtp(event.target.value.replace(/\D/g, ""));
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
              disabled={authStore.isLoading || otp.length !== 6}
            >
              {authStore.isLoading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              className="secondary-button auth-secondary-full"
              onClick={handleResend}
              disabled={authStore.isLoading || !authStore.resetEmail}
            >
              Resend OTP
            </button>
          </form>

          <div className="auth-bottom-text auth-bottom-separated">
            <Link
              to="/forgot-password"
              onClick={() => authStore.clearMessages()}
            >
              Change email
            </Link>
            <Link to="/login" onClick={() => authStore.clearMessages()}>
              Back to login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
});