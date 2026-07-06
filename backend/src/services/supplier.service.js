const SupplierModel = require("../models/supplier.model");

const getAllSuppliers = async () => {
  return await SupplierModel.getAll();
};

const getSupplierById = async (id) => {
  return await SupplierModel.getById(id);
};

const createSupplier = async (data) => {
  return await SupplierModel.create(data);
};

const updateSupplier = async (id, data) => {
  return await SupplierModel.update(id, data);
};

const deleteSupplier = async (id) => {
  return await SupplierModel.delete(id);
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
};