import { Router } from "express";
import { createOrder } from "../controllers/order";
import { validateCreateOrder } from "../middlewares/validations";

export const orderRouter = Router();

orderRouter.post('/', validateCreateOrder, createOrder);