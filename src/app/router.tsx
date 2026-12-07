import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../features/auth/components/AuthLayout.tsx";
import LoginPage from "../pages/LoginPage";

// Import your pages
// import HomePage from "../pages/HomePage";
// import NotFoundPage from "../pages/NotFoundPage";

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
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