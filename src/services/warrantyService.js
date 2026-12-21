
import api from "./api";

// Create Warranty
export const createWarranty = async (warrantyData, token) => {
  const response = await api.post("/warranty", warrantyData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

// Get All Warranties
export const getAllWarranties = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/warranty", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

// Get Warranty By ID
export const getWarrantyById = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.get(`/warranty/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

// Update Warranty
export const updateWarranty = async (id, warrantyData, token) => {
  const response = await api.put(`/warranty/${id}`, warrantyData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

// Delete Warranty
export const deleteWarranty = async (id, token) => {
  const response = await api.delete(`/warranty/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};
