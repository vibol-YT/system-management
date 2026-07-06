import api from "./api";

// GET ALL
const getAllSuppliers = async () => {
  const response = await api.get("/suppliers");
  return response.data;
};

// GET BY ID
const getSupplierById = async (id) => {
  const response = await api.get(`/suppliers/${id}`);
  return response.data;
};

// CREATE
const createSupplier = async (data) => {
  const response = await api.post("/suppliers", data);
  return response.data;
};

// UPDATE
const updateSupplier = async (id, data) => {
  const response = await api.put(`/suppliers/${id}`, data);
  return response.data;
};

// DELETE
const deleteSupplier = async (id) => {
  const response = await api.delete(`/suppliers/${id}`);
  return response.data;
};

export default {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
};