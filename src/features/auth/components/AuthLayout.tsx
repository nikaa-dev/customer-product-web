import { Outlet } from "react-router-dom";
import "./AuthLayout.css";

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <section className="auth-banner">
        <div className="auth-brand">
          <span className="brand-icon">S</span>
          <span>ShopEase</span>
        </div>

        <div className="auth-banner-content">
          <h1>Discover products you love.</h1>
          <p>
            Your favorite products, amazing deals,
            and convenient shopping experience.
          </p>
        </div>

        <div className="auth-banner-footer">
          © 2026 ShopEase. All rights reserved.
        </div>
      </section>

      <section className="auth-content">
        <Outlet />
      </section>
    </div>
  );
};

export default AuthLayout;