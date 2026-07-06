const supplierService = require("../services/supplier.service");

// GET ALL
exports.getAllSuppliers = async (req, res) => {
  try {
    const data = await supplierService.getAllSuppliers();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET BY ID
exports.getSupplierById = async (req, res) => {
  try {
    const data = await supplierService.getSupplierById(req.params.id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// CREATE
exports.createSupplier = async (req, res) => {
  try {
    const data = await supplierService.createSupplier(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE
exports.updateSupplier = async (req, res) => {
  try {
    const data = await supplierService.updateSupplier(req.params.id, req.body);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE
exports.deleteSupplier = async (req, res) => {
  try {
    const data = await supplierService.deleteSupplier(req.params.id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};