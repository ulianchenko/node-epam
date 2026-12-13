import { Router } from 'express';
import {
  createProductController,
  deleteProductController,
  getProductByIdController,
  getProductsController,
  updateProductController,
} from '../controllers/products.controller';
import { authenticateToken } from '../middlewares/auth.middleware';
import { requireAdmin } from '../middlewares/admin.middleware';

const productsRouter = Router();

productsRouter.use(authenticateToken);

productsRouter.get('/', getProductsController);
productsRouter.get('/:id', getProductByIdController);
productsRouter.post('/', createProductController);
productsRouter.put('/:id', updateProductController);
productsRouter.delete('/:id', requireAdmin, deleteProductController);

export default productsRouter;
