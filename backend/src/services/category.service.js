const CategoryModel = require("../models/category.model");

// GET ALL
const getAllCategories = async () => {
  return await CategoryModel.getAll();
};

// GET BY ID
const getCategoryById = async (id) => {
  return await CategoryModel.getById(id);
};

// CREATE
const createCategory = async (data) => {
  return await CategoryModel.create(data);
};

// UPDATE
const updateCategory = async (id, data) => {
  return await CategoryModel.update(id, data);
};

// DELETE
const deleteCategory = async (id) => {
  return await CategoryModel.delete(id);
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};