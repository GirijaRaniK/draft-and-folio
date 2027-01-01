
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      if (!API_BASE_URL) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Login failed. Please try again.");
        return;
      }

      // Update global authentication state
      setUser(result.user);

      alert("Login Successful!");

      setFormData({
        email: "",
        password: "",
      });

      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);
      alert(error.message || "Unable to connect to the server.");

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login-page">
      <div className="login-overlay">
        <div className="login-container">

          <div className="login-heading">
            <h2>Welcome Back!</h2>
            <p>Sign in to continue your creative journey.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Signing In..." : "Login"}
            </button>

          </form>

          <div className="login-register-link">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default LoginPage;
