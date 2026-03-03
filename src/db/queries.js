import pool from './pool.js';

export const getAllProducts = async () => {
  const { rows } = await pool.query(`
    SELECT products.id as id, products.name, products.quantity_in_stock as quantity, brands.name as brand, categories.name as category FROM products
    INNER JOIN brands
    ON products.brand_id = brands.id
    INNER JOIN categories
    ON products.category_id = categories.id;
    `);
  return rows;
};

export const getProduct = async (productId) => {
  const { rows } = await pool.query(
    `
    SELECT products.id as id, products.name, products.quantity_in_stock as quantity, brands.name as brand, categories.name as category FROM products
    INNER JOIN brands
    ON products.brand_id = brands.id
    INNER JOIN categories
    ON products.category_id = categories.id
    WHERE products.id = $1;
    `,
    [productId],
  );
  return rows[0];
};

export const getAllCategories = async () => {
  const { rows } = await pool.query('SELECT * FROM categories;');
  return rows;
};

export const getAllBrands = async () => {
  const { rows } = await pool.query('SELECT * FROM brands;');
  return rows;
};

export const getBrand = async (brand) => {
  const { rows } = await pool.query('SELECT * FROM brands WHERE name=$1', [brand]);
  return rows[0];
};
export const getCategory = async (category) => {
  const { rows } = await pool.query('SELECT * FROM categories WHERE name=$1', [category]);
  return rows[0];
};

export const addProduct = async (product) => {
  await pool.query(
    `
    INSERT INTO products (name, quantity_in_stock, brand_id, category_id)
    VALUES ($1, $2, $3, $4)
    `,
    [product.name, product.quantity, product.brandID, product.categoryID],
  );
};

export const updateProduct = async (product) => {
  await pool.query(
    `
    UPDATE products 
    SET name = $1, quantity_in_stock = $2, brand_id = $3, category_id = $4, updated_at = $5
    WHERE id = $6;
    `,
    [product.name, product.quantity, product.brandID, product.categoryID, new Date(), product.id],
  );
};

export const deleteProduct = async (productID) => {
  await pool.query(
    `
    DELETE FROM products WHERE id = $1;
    `,
    [productID],
  );
};

export const getCategoryProducts = async (category) => {
  const products = await pool.query(
    `
    SELECT products.id as id, products.name, products.quantity_in_stock as quantity, brands.name as brand, categories.name as category FROM products
    INNER JOIN categories
    ON products.category_id = categories.id
    INNER JOIN brands
    ON products.brand_id = brands.id
    WHERE categories.id = $1;
    `,
    [category],
  );
  return products.rows;
};

export const getCategoryById = async (categoryId) => {
  const { rows } = await pool.query(`SELECT * FROM categories WHERE id=$1;`, [categoryId]);
  return rows[0];
};

export const addCategory = async (category) => {
  await pool.query(
    `
    INSERT INTO categories (name) VALUES($1);
    `,
    [category.name],
  );
};

export const updateCategory = async (category) => {
  await pool.query(
    `
    UPDATE categories SET name=$1 WHERE id=$2;
    `,
    [category.name, category.id],
  );
};

export const deleteCategory = async (id) => {
  await pool.query(
    `
    DELETE FROM products WHERE category_id = $1;
    `,
    [id],
  );
  await pool.query(
    `
    DELETE FROM categories WHERE id=$1;
    `,
    [id],
  );
};
