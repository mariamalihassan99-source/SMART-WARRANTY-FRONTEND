
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

import { getAllProducts } from "../services/productServices";
import { getAllWarranties } from "../services/warrantyService";
import { getAllNotifications } from "../services/NotificationService";

import "../styles/Dashboard.css";

function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // State
    const [products, setProducts] = useState([]);
    const [warranties, setWarranties] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    // Get dashboard data
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Get all products
                const productsResponse = await getAllProducts(token);

                if (Array.isArray(productsResponse.data)) {
                    setProducts(productsResponse.data);
                } else {
                    setProducts(productsResponse.data?.products || []);
                }

                // Get all warranties
                const warrantiesResponse = await getAllWarranties();

                console.log("Warranties response:", warrantiesResponse);

                if (Array.isArray(warrantiesResponse)) {
                    setWarranties(warrantiesResponse);
                } else {
                    setWarranties(warrantiesResponse?.warranties || []);
                }

                // Get all notifications
                const notificationsResponse = await getAllNotifications(token);

                console.log("Notifications response:", notificationsResponse);

                if (Array.isArray(notificationsResponse.data)) {
                    setNotifications(notificationsResponse.data);
                } else {
                    setNotifications(
                        notificationsResponse.data?.notifications || []
                    );
                }

            } catch (error) {
                console.log("Error loading dashboard:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Count active warranties
    const activeWarranties = warranties.filter(
        (warranty) => warranty.status === "Active"
    ).length;

    // Count warranties expiring soon
    const expiringSoon = warranties.filter(
        (warranty) => warranty.status === "Expiring Soon"
    ).length;

    // Count expired warranties
    const expiredWarranties = warranties.filter(
        (warranty) => warranty.status === "Expired"
    ).length;

    // Count unread notifications
    const unreadNotifications = notifications.filter(
        (notification) => notification.isRead === false
    ).length;

    // Get upcoming warranties
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingWarranties = warranties
        .filter((warranty) => {
            const expiryDate = new Date(warranty.expiryDate);
            expiryDate.setHours(0, 0, 0, 0);

            return expiryDate >= today;
        })
        .sort((a, b) => {
            return new Date(a.expiryDate) - new Date(b.expiryDate);
        })
        .slice(0, 5);

    // Warranty Health Score
    const totalWarranties = warranties.length;

    const activeScore = totalWarranties > 0
        ? (activeWarranties / totalWarranties) * 40
        : 0;

    const receiptsCount = warranties.filter(
        (warranty) => warranty.receiptUrl
    ).length;

    const receiptsScore = totalWarranties > 0
        ? (receiptsCount / totalWarranties) * 25
        : 0;

    const completeWarranties = warranties.filter(
        (warranty) =>
            warranty.warrantyProvider &&
            warranty.startDate &&
            warranty.expiryDate
    ).length;

    const completeScore = totalWarranties > 0
        ? (completeWarranties / totalWarranties) * 20
        : 0;

    const linkedProducts = warranties.filter(
        (warranty) => warranty.productId
    ).length;

    const linkedScore = totalWarranties > 0
        ? (linkedProducts / totalWarranties) * 15
        : 0;

    const warrantyHealthScore = Math.round(
        activeScore +
        receiptsScore +
        completeScore +
        linkedScore
    );

    const healthStatus =
        warrantyHealthScore >= 85 ? "Excellent" :
        warrantyHealthScore >= 70 ? "Good" :
        warrantyHealthScore >= 50 ? "Fair" :
        "Needs Attention";

    return (
        <div className="dashboard">

            {/* Dashboard Header */}
            <div className="dashboard-header">
                <div>
                    <h1>Welcome, {user?.username} 👋</h1>
                    <p>
                        Here's an overview of your products and warranties.
                    </p>
                </div>

                <button
                    className="add-button"
                    onClick={() => navigate("/products")}
                >
                    + Add Product
                </button>
            </div>

            {loading ? (
                <p>Loading dashboard...</p>
            ) : (
                <>

                    {/* Dashboard Cards */}
                    <div className="dashboard-cards">

                        <div className="dashboard-card">
                            <h3>Total Products</h3>
                            <h2>{products.length}</h2>
                            <p>Products registered</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Active Warranties</h3>
                            <h2>{activeWarranties}</h2>
                            <p>Currently protected</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Expiring Soon</h3>
                            <h2>{expiringSoon}</h2>
                            <p>Need your attention</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Expired Warranties</h3>
                            <h2>{expiredWarranties}</h2>
                            <p>No longer active</p>
                        </div>

                    </div>

                    {/* Warranty Health Score */}
                    <div className="health-score-section">

                        <div className="health-score-header">
                            <div>
                                <h2>Warranty Health Score</h2>
                                <p>
                                    Check how well your warranties are organized.
                                </p>
                            </div>

                            <span className={`health-status ${
                                warrantyHealthScore >= 85 ? "excellent" :
                                warrantyHealthScore >= 70 ? "good" :
                                warrantyHealthScore >= 50 ? "fair" :
                                "attention"
                            }`}>
                                {healthStatus}
                            </span>
                        </div>

                        <div className="health-score-content">

                            <div
                                className="health-score-circle"
                                style={{
                                    background: `conic-gradient(
                                        #773D4B ${warrantyHealthScore * 3.6}deg,
                                        #E9D9C2 0deg
                                    )`
                                }}
                            >
                                <div className="health-score-inner">
                                    <h2>{warrantyHealthScore}</h2>
                                    <span>/ 100</span>
                                </div>
                            </div>

                            <div className="health-score-details">

                                <h3>
                                    {warrantyHealthScore >= 85
                                        ? "Great job!"
                                        : warrantyHealthScore >= 70
                                        ? "Looking good!"
                                        : warrantyHealthScore >= 50
                                        ? "Room for improvement"
                                        : "Let's improve your score!"}
                                </h3>

                                <p>
                                    Keep your product and warranty information
                                    complete and up to date.
                                </p>

                                <div className="health-score-breakdown">
                                    <p>
                                        Active warranties
                                        <strong>
                                            {Math.round(activeScore)}/40
                                        </strong>
                                    </p>

                                    <p>
                                        Saved receipts
                                        <strong>
                                            {Math.round(receiptsScore)}/25
                                        </strong>
                                    </p>

                                    <p>
                                        Complete information
                                        <strong>
                                            {Math.round(completeScore)}/20
                                        </strong>
                                    </p>

                                    <p>
                                        Linked products
                                        <strong>
                                            {Math.round(linkedScore)}/15
                                        </strong>
                                    </p>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Upcoming Warranties */}
                    <div className="dashboard-section">
                        <h2>Upcoming Warranty Expirations</h2>

                        {upcomingWarranties.length === 0 ? (
                            <p>No upcoming warranty expirations.</p>
                        ) : (
                            upcomingWarranties.map((warranty) => (
                                <div
                                    className="upcoming-item"
                                    key={warranty._id}
                                >
                                    <div>
                                        <h3>
                                            {warranty.productId?.productName || "Product"}
                                        </h3>

                                        <p>{warranty.warrantyProvider}</p>
                                    </div>

                                    <div>
                                        <p>
                                            {new Date(
                                                warranty.expiryDate
                                            ).toLocaleDateString()}
                                        </p>

                                        <span className={`warranty-status ${
                                            warranty.status === "Expired"
                                                ? "expired"
                                                : warranty.status === "Expiring Soon"
                                                ? "expiring"
                                                : "active"
                                        }`}>
                                            {warranty.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}

                        <button
                            className="dashboard-link"
                            onClick={() => navigate("/warranties/all")}
                        >
                            View All Warranties
                        </button>
                    </div>

                    {/* Notifications */}
                    <div className="dashboard-section">
                        <h2>
                            Notifications ({unreadNotifications} unread)
                        </h2>

                        {notifications.length === 0 ? (
                            <p>No notifications yet.</p>
                        ) : (
                            notifications.slice(0, 5).map((notification) => (
                                <div
                                    className="dashboard-notification"
                                    key={notification._id}
                                >
                                    <p>{notification.message}</p>

                                    <small>
                                        {new Date(
                                            notification.notificationDate
                                        ).toLocaleDateString()}
                                    </small>
                                </div>
                            ))
                        )}

                        <button
                            className="dashboard-link"
                            onClick={() => navigate("/notifications/all")}
                        >
                            View All Notifications
                        </button>
                    </div>

                </>
            )}

        </div>
    );
}

export default Dashboard;
