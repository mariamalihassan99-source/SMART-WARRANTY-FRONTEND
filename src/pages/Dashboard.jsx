
import { useAuth } from "../context/AuthContext";
import "../styles/Dashboard.css";


function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.username} 👋</h1>
          <p>Here's an overview of your products and warranties.</p>
        </div>

        <button className="add-button">
          + Add Product
        </button>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Products</h3>
          <h2>0</h2>
          <p>Products registered</p>
        </div>

        <div className="dashboard-card">
          <h3>Active Warranties</h3>
          <h2>0</h2>
          <p>Currently protected</p>
        </div>

        <div className="dashboard-card">
          <h3>Expiring Soon</h3>
          <h2>0</h2>
          <p>Need your attention</p>
        </div>

        <div className="dashboard-card">
          <h3>Expired Warranties</h3>
          <h2>0</h2>
          <p>No longer active</p>
        </div>

      </div>

      <div className="dashboard-section">
        <h2>Upcoming Warranty Expirations</h2>
        <p>Your upcoming warranty expirations will appear here.</p>
      </div>

    </div>
  );
}

export default Dashboard;
