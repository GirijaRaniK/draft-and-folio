
import { useState } from "react";
import { Link } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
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

    setMessage("");
    setMessageType("");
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
        throw new Error(
          result.message || "Login failed. Please try again."
        );
      }

      setMessage(result.message || "Login successful!");
      setMessageType("success");

      setFormData({
        email: "",
        password: "",
      });

    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        error.message || "Unable to connect to the server."
      );
      setMessageType("error");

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

            {message && (
              <p className={`login-message ${messageType}`}>
                {message}
              </p>
            )}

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
