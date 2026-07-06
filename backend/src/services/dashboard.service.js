const db = require("../config/db");

// GET DASHBOARD DATA
const getDashboardData = async () => {
  try {
    const [products] = await db.query(
      "SELECT COUNT(*) AS totalProducts FROM products"
    );

    const [categories] = await db.query(
      "SELECT COUNT(*) AS totalCategories FROM categories"
    );

    const [suppliers] = await db.query(
      "SELECT COUNT(*) AS totalSuppliers FROM suppliers"
    );

    return {
      totalProducts: products[0].totalProducts,
      totalCategories: categories[0].totalCategories,
      totalSuppliers: suppliers[0].totalSuppliers,
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getDashboardData,
};