
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

export const createReceipt = async (receiptData) => {
  const response = await api.post("/receipt", receiptData);
  return response.data;
};

export const getAllReceipts = async () => {
  const response = await api.get("/receipt");
  return response.data;
};

export const getReceiptById = async (id) => {
  const response = await api.get(`/receipt/${id}`);
  return response.data;
};

export const updateReceiptById = async (id, receiptData) => {
  const response = await api.put(`/receipt/${id}`, receiptData);
  return response.data;
};

export const deleteReceiptById = async (id) => {
  const response = await api.delete(`/receipt/${id}`);
  return response.data;
};