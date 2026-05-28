import { createBrowserRouter } from "react-router-dom";

import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { ForgotPasswordPage } from "../pages/auth/ForgotPasswordPage";
import { OtpPage } from "../pages/auth/OtpPage";
import { ResetPasswordPage } from "../pages/auth/ResetPasswordPage";
import HomePage from "../pages/home/HomePage";

import { UploadPage } from "../pages/upload/UploadPage";
import { ReviewDocumentsPage } from "../pages/upload/ReviewDocumentsPage";
import { UploadProgressPage } from "../pages/upload/UploadProgressPage";
import { UploadCompletePage } from "../pages/upload/UploadCompletePage";
import { UploadFailedPage } from "../pages/upload/UploadFailedPage";
import { UploadPausedPage } from "../pages/upload/UploadPausedPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/otp",
    element: <OtpPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },

  // Giữ lại upload cũ, sau này đổi thành Upload Business Card Image
  {
    path: "/upload",
    element: <UploadPage />,
  },
  {
    path: "/upload/review",
    element: <ReviewDocumentsPage />,
  },
  {
    path: "/upload/progress",
    element: <UploadProgressPage />,
  },
  {
    path: "/upload/complete",
    element: <UploadCompletePage />,
  },
  {
    path: "/upload/failed",
    element: <UploadFailedPage />,
  },
  {
    path: "/upload/paused",
    element: <UploadPausedPage />,
  },
]);