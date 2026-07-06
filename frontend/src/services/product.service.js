import api from "./../services/api";

// GET ALL

const getAllProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// GET BY ID
const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

// CREATE (with image)
const createProduct = async (formData) => {
  const res = await api.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// UPDATE
const updateProduct = async (id, formData) => {
  const res = await api.put(`/products/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// DELETE
const deleteProduct = async (id) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};

export default {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};