
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const token = response.data.token;

      if (!token) {
        setError("Login response did not contain a token.");
        return;
      }

      localStorage.setItem("token", token);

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
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.logo}>AI Resume Builder</h1>

        <h2 style={styles.heading}>Welcome Back!</h2>
        <p style={styles.subtitle}>
          Login to manage your professional resumes.
        </p>

        <form onSubmit={handleLogin}>
          <label style={styles.label}>Email Address</label>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #eef2ff, #ddd6fe)",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "white",
    width: "100%",
    maxWidth: "420px",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.1)",
  },
  logo: {
    color: "#4f46e5",
    textAlign: "center",
    fontSize: "25px",
    marginBottom: "30px",
  },
  heading: {
    fontSize: "25px",
    marginBottom: "8px",
    color: "#1e293b",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "14px",
    marginBottom: "25px",
  },
  label: {
    display: "block",
    fontWeight: "bold",
    fontSize: "14px",
    marginBottom: "8px",
    color: "#334155",
  },
  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "#dc2626",
    fontSize: "13px",
    marginBottom: "15px",
  },
  footer: {
    textAlign: "center",
    marginTop: "25px",
    fontSize: "14px",
    color: "#64748b",
  },
};

export default Login;
