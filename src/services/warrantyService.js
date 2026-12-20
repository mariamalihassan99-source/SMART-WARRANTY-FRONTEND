
import api from "./api";

// Create Warranty
export const createWarranty = async (warrantyData) => {
    const response = await api.post("/warranty", warrantyData);
    return response.data;
};

// Get All Warranties
export const getAllWarranties = async () => {
    const response = await api.get("/warranty");
    return response.data;
};

// Get Warranty By ID
export const getWarrantyById = async (id) => {
    const response = await api.get(`/warranty/${id}`);
    return response.data;
};

// Update Warranty
export const updateWarranty = async (id, warrantyData) => {
    const response = await api.put(`/warranty/${id}`, warrantyData);
    return response.data;
};

// Delete Warranty
export const deleteWarranty = async (id) => {
    const response = await api.delete(`/warranty/${id}`);
    return response.data;
};