import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
    getAllNotifications,
    deleteNotification,
    updateNotification
} from "../../services/NotificationService";

import "../../styles/Notifications.css";

const AllNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const fetchNotifications = async () => {
        try {
            const response = await getAllNotifications(token);
            setNotifications(response.data);
        } catch (error) {
            console.log("Error fetching notifications:", error);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const handleMarkAsRead = async (notification) => {
        try {
            await updateNotification(
                notification._id,
                { isRead: true },
                token
            );

            fetchNotifications();
        } catch (error) {
            console.log("Error updating notification:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteNotification(id, token);
            fetchNotifications();
        } catch (error) {
            console.log("Error deleting notification:", error);
        }
    };

    return (
        <div className="notifications-page">

            <div className="notifications-header">
                <div>
                    <h1>Notifications</h1>
                    <p>Manage your product notifications</p>
                </div>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </div>

            <div className="notifications-card">
                {notifications.length === 0 ? (
                    <p className="empty-notifications">
                        No notifications yet.
                    </p>
                ) : (
                    notifications.map((notification) => (
                        <div
                            className={`notification-item ${
                                notification.isRead ? "read" : "unread"
                            }`}
                            key={notification._id}
                        >
                            <div className="notification-info">
                                <h3>{notification.product?.productName || "Product"}</h3>

                                <p>{notification.message}</p>

                                <small>
                                    {new Date(
                                        notification.notificationDate
                                    ).toLocaleDateString()}
                                </small>
                            </div>

                            <div className="notification-actions">
                                {!notification.isRead && (
                                    <button
                                        onClick={() =>
                                            handleMarkAsRead(notification)
                                        }
                                    >
                                        Mark as Read
                                    </button>
                                )}

                                <button
                                    className="delete-notification"
                                    onClick={() =>
                                        handleDelete(notification._id)
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>
    );
};

export default AllNotifications;