import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

export const getAllNotifications = (token) => {
    return api.get("/notification", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export const getNotificationById = (id, token) => {
    return api.get(`/notification/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    
};

export const createNotification = (data, token) => {
    return api.post("/notification", data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export const updateNotification = (id, data, token) => {
    return api.put(`/notification/${id}`, data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export const deleteNotification = (id, token) => {
    return api.delete(`/notification/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};