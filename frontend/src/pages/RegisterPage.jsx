
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css";

function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile_no: "",
    password: "",
    confirm_password: "",
  });
  const navigate = useNavigate();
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

    // Validate password
    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    // Validate confirm password
    if (formData.password !== formData.confirm_password) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      if (!API_BASE_URL) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            full_name: formData.full_name,
            email: formData.email,
            mobile_no: formData.mobile_no,
            password: formData.password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Registration failed. Please try again.");
        return;
      }

      alert("Registration Successful! Please login to continue.");

      setFormData({
        full_name: "",
        email: "",
        mobile_no: "",
        password: "",
        confirm_password: "",
      });

      navigate("/login");

    } catch (error) {
      console.error("Registration error:", error);

      alert(error.message || "Unable to connect to the server.");

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-overlay">
        <div className="register-container">

          <div className="register-heading">
            <h2>Create Your Account</h2>
            <p>Your creative journey starts here.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="register-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="full_name"
                placeholder="Enter your full name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-input-group">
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

            <div className="register-input-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile_no"
                placeholder="Enter your mobile number"
                value={formData.mobile_no}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            <div className="register-input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirm_password"
                placeholder="Confirm your password"
                value={formData.confirm_password}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <p className={`register-message ${messageType}`}>
                {message}
              </p>
            )}

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <div className="register-login-link">
            Already have an account?
            <a href="/login"> Login</a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default RegisterPage;
