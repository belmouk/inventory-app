import { body, matchedData, validationResult } from 'express-validator';

export const validateCategory = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Please input a category name.')
    .isLength({ max: 255 })
    .withMessage('Category name should be less than 255 characters'),
];

export const handleStoreValidation = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).render('categories/create', {
      title: 'New category',
      errors: errors.array(),
      oldInput: req.body,
    });
  } else {
    req.category = matchedData(req);
    next();
  }
};

export const handleUpdateValidation = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).render('categories/edit', {
      title: 'Edit category',
      errors: errors.array(),
      oldInput: req.body,
    });
  } else {
    req.category = matchedData(req);
    next();
  }
};
