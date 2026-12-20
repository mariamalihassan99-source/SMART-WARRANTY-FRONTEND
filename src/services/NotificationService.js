import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

// Create a notification
export const createNotification = async (data, token) => {
    const response = await api.post("/notifications", data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

// Get all notifications
export const getAllNotifications = (token) => {
    return api.get("/notifications", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

// Get notification by ID
export const getNotificationById = (id, token) => {
    return api.get(`/notifications/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

// Update notification
export const updateNotification = (id, data, token) => {
    return api.put(`/notifications/${id}`, data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

// Delete notification
export const deleteNotification = (id, token) => {
    return api.delete(`/notifications/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};