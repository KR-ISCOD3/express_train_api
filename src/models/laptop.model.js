import pool from '../config/db.js';

/**
 * CREATE laptop
 */
export const createLaptop = async ({ name, brand_id, price, description, image}) => {
  const [result] = await pool.query(
    `
    INSERT INTO laptops (name, brand_id, price, description, image)
    VALUES (?, ?, ?, ?, ?)
    `,
    [name, brand_id, price, description, image]
  );

  return result;
};

/**
 * READ all laptops
 */
export const findAllLaptops = async () => {
  const [rows] = await pool.query(`
    SELECT * FROM laptops
    ORDER BY id DESC
  `);

  return rows;
};

/**
 * READ laptop by id
 */
export const findLaptopById = async (id) => {
  const [rows] = await pool.query(
    `SELECT * FROM laptops WHERE id = ?`,
    [id]
  );

  return rows[0];
};

/**
 * UPDATE laptop
 */
export const updateLaptop = async (id, {
  name,
  brand_id,
  price,
  description,
  image,
}) => {
  const [result] = await pool.query(
    `
    UPDATE laptops
    SET name = ?, brand_id = ?, price = ?, description = ?, image = ?
    WHERE id = ?
    `,
    [name, brand_id, price, description, image, id]
  );

  return result;
};

/**
 * DELETE laptop
 */
export const deleteLaptop = async (id) => {
  const [result] = await pool.query(
    `DELETE FROM laptops WHERE id = ?`,
    [id]
  );

  return result;
};
