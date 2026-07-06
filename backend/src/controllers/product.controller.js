

const productService = require('../services/product.service');

// Get all products

const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product =
      await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      data: product,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create a new product
const createProduct = async (req, res) => {
  try {
    const image = req.file ? req.file.filename : null;

    const {
      title,
      description,
      price,
      quantity,
      category_id,
      supplier_id,
      status,
    } = req.body;

    // 🔥 VALIDATION (this prevents 500 errors)
    if (!title || !price) {
      return res.status(400).json({
        success: false,
        message: "Title and price are required",
      });
    }

    const result = await productService.createProduct(
      {
        title,
        description,
        price,
        quantity,
        category_id,
        supplier_id,
        status,
      },
      image
    );

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: {
        id: result.insertId,
        ...req.body,
        image,
      },
    });

  } catch (error) {
    console.log("CREATE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};

// Update a Products
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const image = req.file ? req.file.filename : null;

    const result = await productService.updateProduct(
      id,
      req.body,
      image
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    });
  }
};

// Delete a Product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await productService.deleteProduct(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};





module.exports =  {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}