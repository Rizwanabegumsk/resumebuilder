
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/register", formData);

      alert(response.data.message || "Account created successfully!");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <style>{`
        * { box-sizing: border-box; }

        .register-page {
          min-height: 100vh;
          display: flex;
          background: #f5f6fc;
          font-family: Inter, Arial, sans-serif;
          color: #18213b;
        }

        .register-main {
          width: 54%;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 35px 25px;
        }

        .register-card {
          width: 100%;
          max-width: 430px;
        }

        .register-brand {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -.8px;
          margin-bottom: 55px;
        }

        .register-brand span {
          color: #7462e8;
        }

        .register-heading {
          margin-bottom: 29px;
        }

        .register-heading h1 {
          font-size: 32px;
          letter-spacing: -1px;
          margin: 0 0 10px;
        }

        .register-heading p {
          color: #858ba0;
          font-size: 14px;
          margin: 0;
        }

        .register-field {
          margin-bottom: 19px;
        }

        .register-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #343d57;
          margin-bottom: 9px;
        }

        .register-input {
          width: 100%;
          height: 51px;
          padding: 0 15px;
          border: 1px solid #e1e4ef;
          border-radius: 10px;
          background: white;
          font-size: 14px;
          outline: none;
          color: #18213b;
          transition: .2s;
        }

        .register-input:focus {
          border-color: #7462e8;
          box-shadow: 0 0 0 4px rgba(116,98,232,.1);
        }

        .register-password-wrap {
          position: relative;
        }

        .register-password-wrap .register-input {
          padding-right: 65px;
        }

        .register-eye {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #7569c6;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
        }

        .register-error {
          padding: 12px 14px;
          border-radius: 9px;
          background: #fff0f0;
          color: #c03939;
          font-size: 13px;
          margin-bottom: 18px;
        }

        .register-submit {
          width: 100%;
          height: 52px;
          margin-top: 8px;
          border: none;
          border-radius: 10px;
          color: white;
          background: linear-gradient(100deg, #6655dc, #8870ed);
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(102,85,220,.22);
          transition: .2s;
        }

        .register-submit:hover {
          transform: translateY(-2px);
        }

        .register-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .register-login {
          text-align: center;
          margin-top: 25px;
          color: #858ba0;
          font-size: 14px;
        }

        .register-login a {
          color: #6655dc;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
        }

        .register-login a:hover {
          text-decoration: underline;
        }

        .register-showcase {
          flex: 1;
          min-height: 100vh;
          padding: 55px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          color: white;
          background: linear-gradient(145deg, #171e40, #29235c 60%, #5945ae);
          position: relative;
          overflow: hidden;
        }

        .register-showcase:before {
          content: "";
          position: absolute;
          width: 480px;
          height: 480px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -190px;
          bottom: -100px;
        }

        .register-showcase:after {
          content: "";
          position: absolute;
          width: 330px;
          height: 330px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -115px;
          bottom: -25px;
        }

        .register-showcase-content {
          max-width: 450px;
          position: relative;
          z-index: 1;
        }

        .register-tag {
          display: inline-block;
          padding: 9px 14px;
          border-radius: 30px;
          background: rgba(255,255,255,.13);
          color: #d9d2ff;
          font-size: 12px;
          margin-bottom: 27px;
        }

        .register-showcase h2 {
          font-size: clamp(34px, 4vw, 49px);
          line-height: 1.15;
          letter-spacing: -1.8px;
          margin: 0 0 20px;
        }

        .register-showcase p {
          color: #c7c9e2;
          line-height: 1.8;
          font-size: 15px;
        }

        .register-benefits {
          margin-top: 38px;
          display: grid;
          gap: 17px;
        }

        .register-benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #e4e1ff;
          font-size: 14px;
        }

        .register-check {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          background: rgba(255,255,255,.15);
          border-radius: 8px;
        }

        @media(max-width: 800px) {
          .register-showcase {
            display: none;
          }

          .register-main {
            width: 100%;
            min-height: 100vh;
          }

          .register-brand {
            margin-bottom: 40px;
          }
        }
      `}</style>

      <main className="register-main">
        <div className="register-card">
          <div className="register-brand">
            Resume<span>AI.</span>
          </div>

          <div className="register-heading">
            <h1>Create your account</h1>
            <p>Start building a resume that gets noticed.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="register-error">{error}</div>
            )}

            <div className="register-field">
              <label className="register-label">Full name</label>
              <input
                className="register-input"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label className="register-label">Email address</label>
              <input
                className="register-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label className="register-label">Password</label>

              <div className="register-password-wrap">
                <input
                  className="register-input"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="register-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <button
              className="register-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create my account →"}
            </button>
          </form>

          <div className="register-login">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </main>

      <aside className="register-showcase">
        <div className="register-showcase-content">
          <div className="register-tag">
            ✦ YOUR CAREER, YOUR STORY
          </div>

          <h2>Make your first impression unforgettable.</h2>

          <p>
            Your experience deserves to be presented beautifully.
            Let AI help you create a resume that reflects your potential.
          </p>

          <div className="register-benefits">
            <div className="register-benefit">
              <span className="register-check">✓</span>
              Create professional resumes
            </div>

            <div className="register-benefit">
              <span className="register-check">✓</span>
              Choose from beautiful templates
            </div>

            <div className="register-benefit">
              <span className="register-check">✓</span>
              Manage your career documents in one place
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default Register;
