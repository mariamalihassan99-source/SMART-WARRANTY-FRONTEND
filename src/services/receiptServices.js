
import api from "./api";

// Create Receipt
export const createReceipt = async (receiptData) => {
  const response = await api.post("/receipts", receiptData);
  return response.data;
};

// Get All Receipts
export const getAllReceipts = async () => {
  const response = await api.get("/receipts");
  return response.data;
};

// Get Receipt By ID
export const getReceiptById = async (id) => {
  const response = await api.get(`/receipts/${id}`);
  return response.data;
};

// Update Receipt
export const updateReceiptById = async (id, receiptData) => {
  const response = await api.put(`/receipts/${id}`, receiptData);
  return response.data;
};

// Delete Receipt
export const deleteReceiptById = async (id) => {
  const response = await api.delete(`/receipts/${id}`);
  return response.data;
};
