import * as db from '../db/queries.js';

export const index = async (req, res) => {
  const products = await db.getAllProducts();
  res.render('./products/index', { title: 'Product list', products: products });
};

export const show = async (req, res) => {
  const product = await db.getProduct(req.params.id);
  res.render('./products/show', { title: 'Product details', product: product });
};

export const create = async (req, res) => {
  const [categories, brands] = await Promise.all([db.getAllCategories(), db.getAllBrands()]);
  res.render('./products/create', {
    title: 'New product',
    categories: categories,
    brands: brands,
    errors: [],
  });
};

export const store = async (req, res) => {
  const { name, brand, quantity, category } = req.product;
  const [brandObject, categoryObject] = await Promise.all([
    db.getBrand(brand),
    db.getCategory(category),
  ]);
  await db.addProduct({ name, brandID: brandObject.id, quantity, categoryID: categoryObject.id });
  res.redirect(req.get('Referer') || '/products');
};

export const edit = async (req, res) => {
  const [product, categories, brands] = await Promise.all([
    db.getProduct(req.params.id),
    db.getAllCategories(),
    db.getAllBrands(),
  ]);
  res.render('./products/edit', {
    title: 'Edit product',
    oldInput: product,
    categories: categories,
    brands: brands,
    errors: [],
  });
};

export const update = async (req, res) => {
  const { name, brand, category, quantity } = req.product;
  const [brandObject, categoryObject] = await Promise.all([
    db.getBrand(brand),
    db.getCategory(category),
  ]);
  db.updateProduct({
    name,
    brandID: brandObject.id,
    categoryID: categoryObject.id,
    quantity,
    id: req.params.id,
  });
  res.redirect('/products');
};

export const destroy = async (req, res) => {
  await db.deleteProduct(req.params.id);
  res.redirect('/products');
};
