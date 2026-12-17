
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  BedDouble,
  Users,
  CheckCircle2,
} from "lucide-react";

import { useGuestHouse } from "../context/GuestHouseContext";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useGuestHouse();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      const result = login(email.trim(), password);

      if (result?.success) {
        navigate(
          result.user.role === "ADMIN"
            ? "/admin/dashboard"
            : "/user/dashboard",
          { replace: true }
        );
      } else {
        setError(result?.message || "Invalid email or password.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (role) => {
    if (role === "ADMIN") {
      setEmail("admin@gmail.com");
      setPassword("admin123");
    } else {
      setEmail("akshaya@gmail.com");
      setPassword("user123");
    }
    setError("");
  };

  return (
    <div className="login-page">
      <div className="login-shell">

        {/* LEFT BRANDING PANEL */}
        <section className="login-visual">
          <div className="login-brand">
            <div className="login-brand-icon">
              <Building2 size={25} />
            </div>
            <span>GUEST HOUSE</span>
          </div>

          <div className="login-visual-content">
            <span className="login-welcome-tag">
              <span className="welcome-dot" />
              EMPLOYEE ACCOMMODATION PORTAL
            </span>

            <h1>
              A comfortable stay.
              <br />
              A <span>better experience.</span>
            </h1>

            <p>
              Manage employee accommodation, room availability,
              cleaning schedules and maintenance requests
              all in one convenient place.
            </p>

            <div className="login-feature-list">
              <div className="login-feature">
                <div className="feature-icon">
                  <BedDouble size={19} />
                </div>
                <div>
                  <strong>Smart Bed Management</strong>
                  <span>Track room and bed availability</span>
                </div>
              </div>

              <div className="login-feature">
                <div className="feature-icon">
                  <Users size={19} />
                </div>
                <div>
                  <strong>Employee Management</strong>
                  <span>Organized accommodation access</span>
                </div>
              </div>

              <div className="login-feature">
                <div className="feature-icon">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <strong>Easy Issue Reporting</strong>
                  <span>Keep track of maintenance requests</span>
                </div>
              </div>
            </div>
          </div>

          <div className="login-visual-footer">
            <span>Designed for better employee living.</span>
            <span>© 2026 Guest House Management</span>
          </div>

          <div className="login-decoration login-decoration-one" />
          <div className="login-decoration login-decoration-two" />
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="login-form-panel">
          <div className="login-form-container">

            <div className="login-mobile-brand">
              <div className="login-brand-icon">
                <Building2 size={23} />
              </div>
              <span>GUEST HOUSE</span>
            </div>

            <div className="login-heading">
              <span className="login-small-heading">WELCOME BACK</span>
              <h2>Sign in to your account</h2>
              <p>
                Enter your credentials to access your dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>

                <div className="login-input-wrapper">
                  <Mail size={19} />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-password">Password</label>

                <div className="login-input-wrapper">
                  <Lock size={19} />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error" role="alert">
                  <span>!</span>
                  {error}
                </div>
              )}

              <button
                className="login-submit-button"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            <div className="login-divider">
              <span />
              <p>DEMO ACCESS</p>
              <span />
            </div>

            <div className="demo-credential-list">
              <button
                type="button"
                className="demo-credential"
                onClick={() => fillCredentials("ADMIN")}
              >
                <div className="demo-credential-icon admin-demo-icon">
                  <ShieldCheck size={20} />
                </div>

                <div className="demo-credential-info">
                  <strong>Administrator</strong>
                  <span>admin@gmail.com</span>
                  <small>Password: admin123</small>
                </div>

                <span className="demo-fill-label">Use account</span>
              </button>

              <button
                type="button"
                className="demo-credential"
                onClick={() => fillCredentials("USER")}
              >
                <div className="demo-credential-icon user-demo-icon">
                  <Users size={20} />
                </div>

                <div className="demo-credential-info">
                  <strong>Employee User</strong>
                  <span>akshaya@gmail.com</span>
                  <small>Password: user123</small>
                </div>

                <span className="demo-fill-label">Use account</span>
              </button>
            </div>

            <div className="login-security-note">
              <CheckCircle2 size={16} />
              <span>Choose a demo account to fill the login details.</span>
            </div>

            <div className="login-mobile-footer">
              © 2026 Guest House Management System
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
