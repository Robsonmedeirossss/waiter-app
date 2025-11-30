import { Router } from "express";
import { validateObjectId } from "./middleware/validateId.js";
import { makeCategoryController } from "./modules/Category/factories/makeCategoryController.js";
import { makeProductController } from "./modules/Product/factories/makeProductController.js";
import { makeOrderController } from "./modules/Order/factories/makeOrderController.js";
import multer from "multer";
import { upload } from "./middleware/upload.js";
import path from "node:path";
import type { object } from "zod";

export const router = Router();

const categoryController = makeCategoryController();
const productController = makeProductController();
const orderController = makeOrderController();

router.get('/', (request, response) => response.send("HomePage"));

router.get('/categories', categoryController.index.bind(categoryController));
router.get('/categories/:id', validateObjectId, categoryController.findById.bind(categoryController))
router.post('/categories', categoryController.store.bind(categoryController));
router.delete('/categories/:id', validateObjectId, categoryController.delete.bind(categoryController));

// router.get('/categories/:id/products');

router.get('/products', productController.index.bind(productController));
router.get('/products/:id', validateObjectId,
  productController.findById.bind(productController));
router.post('/products', upload.single("image"),
  productController.store.bind(productController));
router.patch('/products/:id', validateObjectId,
  productController.update.bind(productController));
router.delete('/products/:id', validateObjectId, 
  productController.delete.bind(productController));

router.get('/orders', orderController.index.bind(orderController));
router.get('/orders/:id', validateObjectId,
   orderController.findById.bind(orderController));
router.post('/orders', orderController.store.bind(orderController));
router.patch('/orders/:id', validateObjectId, 
  orderController.update.bind(orderController));
router.delete('/orders/:id', validateObjectId, 
  orderController.delete.bind(orderController));