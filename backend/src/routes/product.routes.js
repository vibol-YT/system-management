const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

const upload = require("../middleware/upload.middleware");

// GET ALL
router.get("/", getAllProducts);

// GET BY ID
router.get("/:id", getProductById);

// CREATE
router.post("/", upload.single("image"), createProduct);

// UPDATE
router.put("/:id", upload.single("image"), updateProduct);

// DELETE
router.delete("/:id", deleteProduct);

module.exports = router;