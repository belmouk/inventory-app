import * as db from '../db/queries.js';

export const index = async (req, res) => {
  const categories = await db.getAllCategories();
  res.render('./categories/index', { title: 'Category list', categories: categories });
};

export const show = async (req, res) => {
  const categoryId = req.params.id;
  const [products, category] = await Promise.all([
    db.getCategoryProducts(categoryId),
    db.getCategoryById(categoryId),
  ]);
  res.render('./categories/show', { title: `${category.name}`, products: products });
};

export const create = async (req, res) => {
  res.render('./categories/create', {
    title: 'New Category',
    errors: [],
    oldInput: {},
  });
};

export const store = async (req, res) => {
  const { name } = req.category;
  await db.addCategory({ name });
  res.redirect('/categories');
};

export const edit = async (req, res) => {
  const category = await db.getCategoryById(req.params.id);
  res.render('categories/edit', {
    title: 'Edit category',
    oldInput: category,
    errors: [],
  });
};

export const update = async (req, res) => {
  const { name } = req.category;
  db.updateCategory({
    name,
    id: req.params.id,
  });
  res.redirect('/categories');
};

export const destroy = async (req, res) => {
  await db.deleteCategory(req.params.id);
  res.redirect('/categories');
};
