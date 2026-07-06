const ProductModel = require("../models/product.model");

const getAllProducts = async () => {
  return await ProductModel.getAll();
};

const getProductById = async (id) => {
  return await ProductModel.getById(id);
};


const createProduct = async (data, image) => {
  return await ProductModel.create(data, image);
};

const updateProduct = async (id, data, image) => {
  return await ProductModel.update(id, data, image);
}


const deleteProduct = async (id) => {
  return await ProductModel.delete(id);
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
}
