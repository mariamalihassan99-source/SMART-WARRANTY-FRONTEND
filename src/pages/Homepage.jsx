
import { useNavigate } from "react-router";
import "../styles/Homepage.css";

function Homepage() {
    const navigate = useNavigate();

    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="home-hero">
                <div className="hero-content">
                    <span className="hero-label">SMART WARRANTY MANAGEMENT</span>

                    <h1>
                        Keep Your Products
                        <span> Protected with Warranti.</span>
                    </h1>

                    <p>
                        Manage your products, track warranties, organize receipts,
                        and receive reminders before your warranties expire.
                        Everything you need in one place.
                    </p>

                    <div className="hero-buttons">
                        <button
                            className="hero-primary-button"
                            onClick={() => navigate("/sign-up")}
                        >
                            Get Started
                        </button>

                        <button
                            className="hero-secondary-button"
                            onClick={() => navigate("/sign-in")}
                        >
                            Sign In
                        </button>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="preview-card">
                        <div className="preview-header">
                            <div>
                                <small>YOUR WARRANTY OVERVIEW</small>
                                <h3>Stay Protected</h3>
                            </div>
                            <span className="preview-icon">✦</span>
                        </div>

                        <div className="preview-stat">
                            <div>
                                <small>Warranty Status</small>
                                <h2>Active Protection</h2>
                            </div>
                            <span className="active-badge">Active</span>
                        </div>

                        <div className="preview-line"></div>

                        <div className="preview-expiry">
                            <div className="expiry-icon">♧</div>
                            <div>
                                <strong>Warranty Reminder</strong>
                                <p>Stay informed before expiry dates.</p>
                            </div>
                        </div>

                        <div className="preview-footer">
                            <span>WARRANTI</span>
                            <span>Manage smarter. Stay protected.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="home-features">
                <div className="home-section-heading">
                    <span>OUR FEATURES</span>
                    <h2>Everything You Need, All in One Place</h2>
                    <p>
                        Simplify the way you manage your products and warranties.
                    </p>
                </div>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon">📦</div>
                        <h3>Product Management</h3>
                        <p>
                            Keep your purchased products and their details
                            organized in one place.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🛡️</div>
                        <h3>Warranty Tracking</h3>
                        <p>
                            Track warranty providers, coverage periods,
                            and expiration dates.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🔔</div>
                        <h3>Smart Notifications</h3>
                        <p>
                            Receive reminders when your warranties
                            are approaching their expiry dates.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🧾</div>
                        <h3>Receipt Management</h3>
                        <p>
                            Store and manage your purchase receipts
                            whenever you need them.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🔧</div>
                        <h3>Maintenance Tracking</h3>
                        <p>
                            Record product issues, repair costs,
                            and maintenance history.
                        </p>
                    </div>
                  <div className="feature-card">
  <div className="feature-icon">🤖</div>
  <h3>AI Receipt Scanner</h3>
  <p>
    Use Gemini AI to automatically scan purchase receipts
    and extract product information, purchase dates,
    prices, and serial numbers.
  </p>
</div>
                </div>
            </section>

            {/* How It Works */}
            <section className="home-how">
                <div className="home-section-heading">
                    <span>HOW IT WORKS</span>
                    <h2>Manage Your Warranties in 3 Simple Steps</h2>
                </div>

                <div className="steps-grid">

                    <div className="step-card">
                        <div className="step-number">01</div>
                        <h3>Add Your Products</h3>
                        <p>
                            Register your purchased products
                            and enter their information.
                        </p>
                    </div>

                    <div className="step-card">
                        <div className="step-number">02</div>
                        <h3>Register Your Warranties</h3>
                        <p>
                            Add warranty details and keep track
                            of coverage and expiry dates.
                        </p>
                    </div>

                    <div className="step-card">
                        <div className="step-number">03</div>
                        <h3>Stay Informed</h3>
                        <p>
                            Receive notifications and stay updated
                            on your warranty status.
                        </p>
                    </div>

                </div>
            </section>

            {/* Final CTA */}
            <section className="home-cta">
                <h2>Ready to Manage Your Warranties Smarter?</h2>
                <p>
                    Start organizing your products and protecting
                    your purchases with Warranti.
                </p>

                <button
                    onClick={() => navigate("/sign-up")}
                >
                    Create Your Account
                </button>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <h2>WARRANTI</h2>
                <p>Manage smarter. Stay protected.</p>
                <small>© 2026 Warranti. All rights reserved BY ENG.Maryam Alsubaie</small>
            </footer>

        </div>
    );
}

export default Homepage;
