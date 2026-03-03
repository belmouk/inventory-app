import { Router } from 'express';

import * as productsController from '../controllers/productsController.js';
import * as productsValidator from '../middlewares/products/productsValidator.js';

const router = Router();

router.get('/', productsController.index);
router.get('/create', productsController.create);
router.get('/show/:id', productsController.show);
router.get('/edit/:id', productsController.edit);

router.post(
  '/store',
  productsValidator.validateProduct,
  productsValidator.handleStoreValidation,
  productsController.store,
);
router.post(
  '/update/:id',
  productsValidator.validateProduct,
  productsValidator.handleUpdateValidation,
  productsController.update,
);
router.post('/delete/:id', productsController.destroy);

export default router;
