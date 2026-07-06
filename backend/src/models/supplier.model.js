const db = require("../config/db");

const SupplierModel = {
  // GET ALL
 getAll: async () => {
  const [rows] = await db.query(
    "SELECT * FROM suppliers ORDER BY supplier_id ASC"
  );
  return rows;
},

  // GET BY ID
  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM suppliers WHERE supplier_id = ?",
      [id]
    );
    return rows[0];
  },

  // CREATE
  create: async (data) => {
    const {
      supplier_name,
      phone,
      email,
      address,
    } = data;

    const [result] = await db.query(
      `INSERT INTO suppliers
      (supplier_name, phone, email, address)
      VALUES (?, ?, ?, ?)`,
      [supplier_name, phone, email, address]
    );

    return result;
  },

  // UPDATE
  update: async (id, data) => {
    const {
      supplier_name,
      phone,
      email,
      address,
    } = data;

    const [result] = await db.query(
      `UPDATE suppliers
       SET supplier_name = ?,
           phone = ?,
           email = ?,
           address = ?
       WHERE supplier_id = ?`,
      [supplier_name, phone, email, address, id]
    );

    return result;
  },

  // DELETE
  delete: async (id) => {
    const [result] = await db.query(
      "DELETE FROM suppliers WHERE supplier_id = ?",
      [id]
    );

    return result;
  },
};

module.exports = SupplierModel;