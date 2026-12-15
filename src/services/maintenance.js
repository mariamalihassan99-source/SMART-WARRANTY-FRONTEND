

import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

async function createMaintenance(data) {
    return api.post("/maintenance", data);
}

async function getAllMaintenance() {
    return api.get("/maintenance");
}

async function getMaintenanceById(id) {
    return api.get(`/maintenance/${id}`);
}

async function updateMaintenance(id, data) {
    return api.put(`/maintenance/${id}`, data);
}

async function deleteMaintenance(id) {
    return api.delete(`/maintenance/${id}`);
}

export { createMaintenance, getAllMaintenance, getMaintenanceById, updateMaintenance, deleteMaintenance };
