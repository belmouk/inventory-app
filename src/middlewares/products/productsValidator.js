import { body, matchedData, validationResult } from 'express-validator';

import * as db from '../../db/queries.js';

export const validateProduct = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Please fill the name field.')
    .isLength({ max: 100 })
    .withMessage('Names should be less than 100 characters long.'),
  body('quantity')
    .trim()
    .notEmpty()
    .withMessage('Please fill the quantity field.')
    .isInt({ min: 0, max: 10_000 })
    .withMessage('Quantity should be a positive integer less than 10,000.'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Please fill the category field.')
    .isLength({ max: 255 })
    .withMessage('Category should be less than 255 characters long.')
    .custom(async (value) => {
      const category = await db.getCategory(value);
      if (!category) {
        throw new Error('Selected category does not exist.');
      }
    }),
  body('brand')
    .trim()
    .notEmpty()
    .withMessage('Please fill the brand field.')
    .isLength({ max: 255 })
    .withMessage('Category should be less than 255 characters long.')
    .custom(async (value) => {
      const brand = await db.getBrand(value);
      if (!brand) {
        throw new Error('Selected brand does not exist.');
      }
    }),
];

export const handleUpdateValidation = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const [categories, brands] = await Promise.all([db.getAllCategories(), db.getAllBrands()]);
    return res.status(400).render('./products/edit', {
      title: 'Edit product',
      oldInput: { ...req.body, id: req.params.id },
      categories: categories,
      brands: brands,
      errors: errors.array(),
    });
  } else {
    const product = matchedData(req);
    req.product = product;
    next();
  }
};

export const handleStoreValidation = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const [categories, brands] = await Promise.all([db.getAllCategories(), db.getAllBrands()]);
    return res.status(400).render('products/create', {
      title: 'New product',
      categories: categories,
      brands: brands,
      errors: errors.array(),
    });
  } else {
    const product = matchedData(req);
    req.product = product;
    next();
  }
};
