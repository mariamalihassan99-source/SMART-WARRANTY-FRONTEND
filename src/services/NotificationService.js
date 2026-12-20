
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

export const getAllNotifications = () => api.get("/notification");
export const getNotificationById = (id) => api.get(`/notification/${id}`);
export const createNotification = (data) => api.post("/notification", data);
export const updateNotification = (id, data) => api.put(`/notification/${id}`, data);
export const deleteNotification = (id) => api.delete(`/notification/${id}`);