
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    alert("You have been logged out successfully.");
    navigate("/login");
  };

  return (
    <section className="dashboard-page">

      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.full_name || "Customer"}!</h1>
          <p>Welcome to your Draft & Folio account.</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>My Orders</h2>
          <p>View and track your orders.</p>
          <button onClick={() => navigate("/orders")}>
            View Orders
          </button>
        </div>

        <div className="dashboard-card">
          <h2>My Cart</h2>
          <p>View products added to your cart.</p>
          <button onClick={() => navigate("/cart")}>
            View Cart
          </button>
        </div>

        <div className="dashboard-card">
          <h2>My Account</h2>
          <p>View your account information.</p>
          <p>{user?.email}</p>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;
