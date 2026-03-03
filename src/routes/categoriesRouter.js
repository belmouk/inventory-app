import { Router } from 'express';

import * as categoriesController from '../controllers/categoriesController.js';
import * as categoriesValidator from '../middlewares/categories/categoriesValidator.js';

const router = Router();

router.get('/', categoriesController.index);
router.get('/create', categoriesController.create);
router.get('/show/:id', categoriesController.show);
router.get('/edit/:id', categoriesController.edit);

router.post(
  '/store',
  categoriesValidator.validateCategory,
  categoriesValidator.handleStoreValidation,
  categoriesController.store,
);
router.post(
  '/update/:id',
  categoriesValidator.validateCategory,
  categoriesValidator.handleUpdateValidation,
  categoriesController.update,
);
router.post('/delete/:id', categoriesController.destroy);

export default router;
