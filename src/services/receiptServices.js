
import api from "./api";

// Create Receipt
export const createReceipt = async (receiptData) => {
  const response = await api.post("/receipt", receiptData);
  return response.data;
};

// Get All Receipts
export const getAllReceipts = async () => {
  const response = await api.get("/receipt");
  return response.data;
};

// Get Receipt By ID
export const getReceiptById = async (id) => {
  const response = await api.get(`/receipt/${id}`);
  return response.data;
};

// Update Receipt
export const updateReceiptById = async (id, receiptData) => {
  const response = await api.put(`/receipt/${id}`, receiptData);
  return response.data;
};

// Delete Receipt
export const deleteReceiptById = async (id) => {
  const response = await api.delete(`/receipt/${id}`);
  return response.data;
};
