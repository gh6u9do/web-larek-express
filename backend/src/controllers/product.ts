import { Response, Request, NextFunction } from "express";
import Product from '../models/product';
import { ConflictError } from "../errors/conflict-error";

// контроллер, который возвращает все товары
export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  // находим все товары в бд
  try {
    const products = await Product.find({});
    // отправляем сформированный объект ответа
    return res.send({
      items : products,
      total: products.length
    });
  }
  catch (err) {
    return next(err);
  }
}


// контроллер который создает новый товар
export const createProduct= async (req: Request, res: Response, next: NextFunction) => {
  // получаем данные из запроса
  const queryData = req.body;

  try {
    // создаем новый документ товара в бд
    const product = await Product.create(queryData);

    // возвращаем статус успешного создания товара и сам созданный товар
    return res.status(201).send(product);

  } catch(error) {
    if(error instanceof Error && error.message.includes('E11000')) {
      return next(new ConflictError('Продукт с таким именем уже существует'));
    }
    return next(error);
  }
}