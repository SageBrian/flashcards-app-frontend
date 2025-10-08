import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---------- GET ----------
export const getData = async (endpoint: string) => {
  const response = await api.get(endpoint);
  return response.data;
};

// ---------- POST ----------
export const postData = async (endpoint: string, data: any) => {
  const response = await api.post(endpoint, data);
  return response.data;
};

// ---------- DELETE ----------
export const deleteData = async (endpoint: string) => {
  const response = await api.delete(endpoint);
  return response.data;
};

// Export instance
export default api;