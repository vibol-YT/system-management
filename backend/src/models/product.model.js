const db = require("../config/db");

// GET ALL
const getAll = async () => {
  const [rows] = await db.query("SELECT * FROM products");
  return rows;
};

// GET BY ID
const getById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM products WHERE product_id= ?",
    [id]
  );

  return rows[0];
};

// CREATE
const create = async (data, image) => {
  const {
    title,
    description,
    price,
    quantity,
    category_id,
    supplier_id,
    status,
  } = data;

  const [result] = await db.query(
    `
    INSERT INTO products
    (
      title,
      description,
      price,
      quantity,
      image,
      category_id,
      supplier_id,
      status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      title,
      description,
      price,
      quantity,
      image,
      category_id,
      supplier_id,
      status,
    ]
  );

  return result;
};

const update = async (id, data, image) => {
  const {
    title,
    description,
    price,
    quantity,
    category_id,
    supplier_id,
    status,
  } = data;

  const sql = `
    UPDATE products
    SET
      title = ?,
      description = ?,
      price = ?,
      quantity = ?,
      category_id = ?,
      supplier_id = ?,
      status = ?,
      image = COALESCE(?, image)
    WHERE product_id = ?
  `;

  const values = [
    title,
    description,
    price,
    quantity,
    category_id,
    supplier_id,
    status,
    image,   // only updates if new image exists
    id,
  ];

  const [result] = await db.query(sql, values);
  return result;
};

// DELETE
const remove = async (id) => {
  const [result] = await db.query(
    "DELETE FROM products WHERE product_id = ?",
    [id]
  );

  return result;
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: remove,
};