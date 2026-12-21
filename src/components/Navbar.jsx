
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { logout, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when navigating to another page
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="mobile-header">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <h2>🛡 Warranti</h2>
      </div>

      {/* Background Overlay */}
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMenu}
        />
      )}

      {/* Sidebar */}
      <nav className={`sidebar ${menuOpen ? "mobile-open" : ""}`}>

        <div className="logo">
          <h2>🛡 Warranti</h2>
          <p>Smart Warranty Manager</p>
        </div>

        <button
          className="mobile-close"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          ✕
        </button>

        <div className="nav-links">

          <Link to="/" className="nav-link">
            <span>⌂</span> Homepage
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" className="nav-link">
                <span>▦</span> Dashboard
              </Link>

              <div className="nav-title">PRODUCTS</div>

              <Link to="/products" className="nav-link">
                <span>＋</span> Create Product
              </Link>

              <Link to="/products/all" className="nav-link">
                <span>□</span> All Products
              </Link>

              <div className="nav-title">WARRANTIES</div>

              <Link to="/warranties" className="nav-link">
                <span>＋</span> Create Warranty
              </Link>

              <Link to="/warranties/all" className="nav-link">
                <span>✓</span> All Warranties
              </Link>

              <div className="nav-title">RECEIPTS</div>

              <Link to="/receipts/CreateReceipt" className="nav-link">
                <span>＋</span> Upload Receipt
              </Link>

              <Link to="/receipts/all" className="nav-link">
                <span>▤</span> All Receipts
              </Link>

              <div className="nav-title">MAINTENANCE</div>

              <Link to="/maintenance/CreateMaintenance" className="nav-link">
                <span>＋</span> Create Maintenance
              </Link>

              <Link to="/maintenance/all" className="nav-link">
                <span>▤</span> All Maintenance
              </Link>

              <div className="nav-title">NOTIFICATIONS</div>

              <Link to="/notifications/all" className="nav-link">
                <span>🔔</span> All Notifications
              </Link>
            </>
          ) : (
            <>
              <Link to="/sign-up" className="nav-link">
                Sign Up
              </Link>

              <Link to="/sign-in" className="nav-link">
                Sign In
              </Link>
            </>
          )}

        </div>

        {user && (
          <div className="sidebar-bottom">
            <button
              onClick={() => {
                closeMenu();
                logout();
              }}
              className="logout-button"
            >
              ↪ Sign Out
            </button>
          </div>
        )}

      </nav>
    </>
  );
}

export default Navbar;
