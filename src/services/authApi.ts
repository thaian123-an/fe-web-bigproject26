import type {
  AuthResponse,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from "../types/auth.types";

const MOCK_EMAIL = "demo@cardly.com";
const MOCK_PASSWORD = "Password@123";
const MOCK_OTP = "123456";

function wait(ms = 650) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function validatePassword(password: string) {
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  const hasNoSpaces = !/\s/.test(password);

  return hasMinLength && hasUppercase && hasDigit && hasSpecial && hasNoSpaces;
}

function validateMobileNumber(value: string) {
  const cleaned = value.replace(/\s/g, "");
  return /^[0-9+]{9,15}$/.test(cleaned);
}

export async function loginApi(payload: LoginPayload): Promise<AuthResponse> {
  await wait();

  const email = payload.email.trim().toLowerCase();

  if (!email || !payload.password) {
    throw new Error("Please enter your email and password.");
  }

  if (email !== MOCK_EMAIL) {
    throw new Error("No account found with this email.");
  }

  if (payload.password !== MOCK_PASSWORD) {
    throw new Error("Incorrect password. Please try again.");
  }

  return {
    token: "mock-cardly-session-token",
    user: {
      id: "user_001",
      name: "Phạm Thái An",
      email: MOCK_EMAIL,
      mobileNumber: "+84901234567",
      initials: "PA",
    },
  };
}

export async function registerApi(payload: RegisterPayload): Promise<string> {
  await wait();

  const email = payload.email.trim().toLowerCase();

  if (!payload.name.trim()) {
    throw new Error("Please enter your name.");
  }

  if (!email) {
    throw new Error("Please enter your email address.");
  }

  if (!validateMobileNumber(payload.mobileNumber)) {
    throw new Error("Please enter a valid mobile number.");
  }

  if (!validatePassword(payload.password)) {
    throw new Error(
      "Password must have at least 8 characters, 1 uppercase letter, 1 digit, 1 special character, and no spaces."
    );
  }

  if (payload.password !== payload.confirmPassword) {
    throw new Error("Confirm password does not match.");
  }

  return "Registration successful. Please check your email to verify your account.";
}

export async function forgotPasswordApi(
  payload: ForgotPasswordPayload
): Promise<string> {
  await wait();

  const email = payload.email.trim().toLowerCase();

  if (!email) {
    throw new Error("Please enter your email address.");
  }

  if (email !== MOCK_EMAIL) {
    throw new Error("No account found with this email.");
  }

  return "OTP code has been sent to your email.";
}

export async function verifyOtpApi(payload: VerifyOtpPayload): Promise<string> {
  await wait();

  if (!payload.email) {
    throw new Error("Missing email. Please restart forgot password flow.");
  }

  if (payload.otp !== MOCK_OTP) {
    throw new Error("Incorrect OTP code. Please try again.");
  }

  return "OTP verified successfully.";
}

export async function resetPasswordApi(
  payload: ResetPasswordPayload
): Promise<string> {
  await wait();

  if (!validatePassword(payload.password)) {
    throw new Error(
      "Password must have at least 8 characters, 1 uppercase letter, 1 digit, 1 special character, and no spaces."
    );
  }

  if (payload.password !== payload.confirmPassword) {
    throw new Error("Confirm password does not match.");
  }

  return "Password has been reset successfully.";
}