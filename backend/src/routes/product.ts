import { validateCreateProduct } from "../middlewares/validations";
import { createProduct, getProducts } from "../controllers/product";
import { Router } from "express";

// крафтим роутер
export const productRouter = Router();

// настраиваем роут для получения всех товаров
productRouter.get('/', getProducts);

// настраиваем роут для создания нового товара
productRouter.post('/', validateCreateProduct, createProduct);