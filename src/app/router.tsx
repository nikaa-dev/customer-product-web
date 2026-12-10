import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../features/auth/components/AuthLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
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
    ],
  },

  {
    path: "/",
    element: <div>Welcome to Customer Product Web</div>,
  },

  {
    path: "*",
    element: <div>404 - Page Not Found</div>,
  },
]);

export default router;
