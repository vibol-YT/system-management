import api from "./api";

const getAllCategories = async () => {
  const response = await api.get("/categories");
  return response.data.data; // ✅ FIX HERE
};

const getCategoryById = async (id) => {
  const response = await api.get(`/categories/${id}`);
  return response.data.data;
};

const createCategory = async (data) => {
  const response = await api.post("/categories", data);
  return response.data;
};

const updateCategory = async (id, data) => {
  const response = await api.put(`/categories/${id}`, data);
  return response.data;
};

const deleteCategory = async (id) => {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
};

export default {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};