const db = require("../config/db");

// ========================
// GET ALL
// ========================
const getAll = async () => {
  const [rows] = await db.query(`
    SELECT *
    FROM categories
    ORDER BY category_id ASC
  `);

  return rows;
};

// ========================
// GET BY ID
// ========================
const getById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM categories WHERE category_id = ?",
    [id]
  );

  return rows[0];
};

// ========================
// NORMALIZE STATUS
// ========================
const normalizeStatus = (status) => {
  if (!status) return "Active";

  return status.toString().toLowerCase() === "inactive"
    ? "Inactive"
    : "Active";
};

// ========================
// CREATE
// ========================
const create = async (data) => {
  const { category_name, description } = data;

  if (!category_name) {
    throw new Error("category_name is required");
  }

  const safeStatus = normalizeStatus(data.status);

  const [result] = await db.query(
    `INSERT INTO categories
    (category_name, description, status, created_at)
    VALUES (?, ?, ?, NOW())`,
    [
      category_name,
      description || "",
      safeStatus,
    ]
  );

  return result;
};

// ========================
// UPDATE
// ========================
const update = async (id, data) => {
  const { category_name, description } = data;

  const safeStatus = normalizeStatus(data.status);

  const [result] = await db.query(
    `UPDATE categories
     SET category_name = ?,
         description = ?,
         status = ?
     WHERE category_id = ?`,
    [
      category_name,
      description || "",
      safeStatus,
      id,
    ]
  );

  return result;
};

// ========================
// DELETE
// ========================
const remove = async (id) => {
  try {
    const [result] = await db.query(
      "DELETE FROM categories WHERE category_id = ?",
      [id]
    );

    return result;
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      throw new Error(
        "Cannot delete category: it is used in products"
      );
    }

    throw error;
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: remove,
};