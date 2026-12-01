
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const token = response.data.token;

      if (!token) {
        setError("Login response did not contain a token.");
        return;
      }

      // Update both localStorage and AuthContext
      login(token);

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <style>{`
        * { box-sizing: border-box; }

        .login-page {
          min-height: 100vh;
          display: flex;
          background: #f5f6fc;
          font-family: Inter, Arial, sans-serif;
          color: #18213b;
        }

        .login-showcase {
          width: 48%;
          min-height: 100vh;
          padding: 55px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          background: linear-gradient(145deg, #111a39, #29235c 65%, #5143a5);
          position: relative;
          overflow: hidden;
        }

        .login-brand {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -.8px;
          position: relative;
          z-index: 1;
        }

        .login-brand span { color: #a99aff; }

        .login-hero {
          max-width: 500px;
          position: relative;
          z-index: 1;
        }

        .login-hero h1 {
          font-size: clamp(36px, 4vw, 55px);
          line-height: 1.12;
          letter-spacing: -2px;
          margin: 0 0 22px;
        }

        .login-hero p {
          color: #c7c9e2;
          font-size: 16px;
          line-height: 1.8;
          max-width: 420px;
        }

        .login-feature {
          margin-top: 25px;
          display: flex;
          align-items: center;
          gap: 13px;
          color: #e0defa;
          font-size: 14px;
        }

        .login-feature-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(255,255,255,.13);
        }

        .login-footer {
          color: #aaaed0;
          font-size: 12px;
          position: relative;
          z-index: 1;
        }

        .login-main {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px 25px;
        }

        .login-card {
          width: 100%;
          max-width: 410px;
        }

        .login-mobile-brand {
          display: none;
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 35px;
        }

        .login-heading { margin-bottom: 32px; }

        .login-heading h2 {
          font-size: 32px;
          letter-spacing: -1px;
          margin: 0 0 10px;
        }

        .login-heading p {
          color: #858ba0;
          margin: 0;
          font-size: 14px;
        }

        .login-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 9px;
          color: #343d57;
        }

        .login-field { margin-bottom: 21px; }

        .login-input {
          width: 100%;
          height: 52px;
          border: 1px solid #e1e4ef;
          border-radius: 11px;
          padding: 0 15px;
          font-size: 14px;
          outline: none;
          background: white;
          color: #18213b;
        }

        .login-input:focus {
          border-color: #7462e8;
          box-shadow: 0 0 0 4px rgba(116,98,232,.1);
        }

        .login-password-wrap { position: relative; }

        .login-password-wrap .login-input { padding-right: 65px; }

        .login-eye {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: none;
          color: #7569c6;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
        }

        .login-error {
          padding: 12px 14px;
          border-radius: 9px;
          background: #fff0f0;
          color: #c03939;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .login-submit {
          width: 100%;
          height: 53px;
          border: none;
          border-radius: 11px;
          color: white;
          background: linear-gradient(100deg, #6655dc, #8870ed);
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(102,85,220,.22);
        }

        .login-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .login-register {
          text-align: center;
          color: #858ba0;
          font-size: 14px;
          margin-top: 27px;
        }

        .login-register a {
          color: #6655dc;
          font-weight: 700;
          text-decoration: none;
        }

        @media(max-width: 800px) {
          .login-showcase { display: none; }
          .login-main {
            min-height: 100vh;
            padding: 30px 22px;
          }
          .login-mobile-brand { display: block; }
        }
      `}</style>

      <aside className="login-showcase">
        <div className="login-brand">
          Resume <span>Builder</span>
        </div>

        <div className="login-hero">
          <h1>Your next opportunity starts with a better resume.</h1>
          <p>
            Build a resume that tells your story, highlights your strengths,
            and helps you stand out in a competitive job market.
          </p>

          {/* <div className="login-feature">
            <span className="login-feature-icon">✦</span>
            AI-powered resume building
          </div> */}

          <div className="login-feature">
            <span className="login-feature-icon">✓</span>
            Professional resume templates
          </div>

          <div className="login-feature">
            <span className="login-feature-icon">↗</span>
            Designed to help you move forward
          </div>
        </div>

        <div className="login-footer">
          © 2026 ResumeBuilder. Build your future.
        </div>
      </aside>

      <main className="login-main">
        <div className="login-card">
          <div className="login-mobile-brand">
            Resume<span style={{ color: "#7462e8" }}>AI.</span>
          </div>

          <div className="login-heading">
            <h2>Welcome back 👋</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleLogin}>
            {error && <div className="login-error">{error}</div>}

            <div className="login-field">
              <label className="login-label">Email address</label>
              <input
                className="login-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label className="login-label">Password</label>

              <div className="login-password-wrap">
                <input
                  className="login-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <button
              className="login-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in to your account →"}
            </button>
          </form>

          <div className="login-register">
            Don't have an account? <Link to="/register">Create account</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
