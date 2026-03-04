import { Router } from 'express';

import categoriesRouter from './categoriesRouter.js';
import productsRouter from './productsRouter.js';

const router = Router();

router.get('/', (req, res) => res.render('index'));

router.use('/products', productsRouter);
router.use('/categories', categoriesRouter);

router.use((err, req, res, next) => {
  console.log(err);
  res.status(500).send('Internal Server Error.');
});

export default router;
