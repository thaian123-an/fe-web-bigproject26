import { makeAutoObservable, runInAction } from "mobx";
import type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
} from "../types/auth.types";
import {
  forgotPasswordApi,
  loginApi,
  registerApi,
  resetPasswordApi,
  verifyOtpApi,
} from "../services/authApi";

class AuthStore {
  user: AuthUser | null = null;
  token: string | null = null;
  resetEmail = "";

  isLoading = false;
  error = "";
  success = "";

  constructor() {
    makeAutoObservable(this);

    const savedToken = localStorage.getItem("cardly_token");
    const savedUser = localStorage.getItem("cardly_user");

    if (savedToken && savedUser) {
      this.token = savedToken;
      this.user = JSON.parse(savedUser);
    }
  }

  clearMessages() {
    this.error = "";
    this.success = "";
  }

  async login(payload: LoginPayload) {
    this.isLoading = true;
    this.clearMessages();

    try {
      const response = await loginApi(payload);

      runInAction(() => {
        this.user = response.user;
        this.token = response.token;
        this.success = "Login successful.";
        localStorage.setItem("cardly_token", response.token);
        localStorage.setItem("cardly_user", JSON.stringify(response.user));
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.error =
          error instanceof Error ? error.message : "Login failed. Please try again.";
      });

      return false;
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async register(payload: RegisterPayload) {
    this.isLoading = true;
    this.clearMessages();

    try {
      const message = await registerApi(payload);

      runInAction(() => {
        this.success = message;
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.error =
          error instanceof Error
            ? error.message
            : "Registration failed. Please try again.";
      });

      return false;
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async sendOtp(email: string) {
    this.isLoading = true;
    this.clearMessages();

    try {
      const message = await forgotPasswordApi({ email });

      runInAction(() => {
        this.resetEmail = email.trim().toLowerCase();
        this.success = message;
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.error =
          error instanceof Error
            ? error.message
            : "Unable to send OTP. Please try again.";
      });

      return false;
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async verifyOtp(otp: string) {
    this.isLoading = true;
    this.clearMessages();

    try {
      const message = await verifyOtpApi({
        email: this.resetEmail,
        otp,
      });

      runInAction(() => {
        this.success = message;
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.error =
          error instanceof Error
            ? error.message
            : "OTP verification failed. Please try again.";
      });

      return false;
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async resetPassword(payload: ResetPasswordPayload) {
    this.isLoading = true;
    this.clearMessages();

    try {
      const message = await resetPasswordApi(payload);

      runInAction(() => {
        this.success = message;
        this.resetEmail = "";
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.error =
          error instanceof Error
            ? error.message
            : "Reset password failed. Please try again.";
      });

      return false;
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  logout() {
    this.user = null;
    this.token = null;
    this.resetEmail = "";
    this.clearMessages();

    localStorage.removeItem("cardly_token");
    localStorage.removeItem("cardly_user");
  }

  get isAuthenticated() {
    return Boolean(this.token && this.user);
  }
}

export const authStore = new AuthStore();