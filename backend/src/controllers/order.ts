import { Request, Response, NextFunction } from "express";
import { faker } from "@faker-js/faker";
import Product from "../models/product";
import { BadRequestError } from "../errors/bad-request-error";
import { NotFoundError } from "../errors/not-found-error";


// функция-контроллер
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {

  // получаем содержание нового заказа из запроса
  const orderBody = req.body;

  // находим все товары по id из запроса
  try {
    const products = await Product.find({
      _id: { $in: orderBody.items }
    });

    // находим id продуктов, которые не были найдены
    const foundIds = products.map(p => p._id.toString());
    const notFoundIds = orderBody.items.filter((id: string) => !foundIds.includes(id));

    if (notFoundIds.length > 0) {
      // возвращаем первый не найденный id
      return next(new NotFoundError(`Товар с id ${notFoundIds[0]} не найден`));
    }

    // проверяем продается ли товар
    if (products.some(p => p.price === null)) {
      // Находим первый товар с price = null
      const nullPriceProduct = products.find(p => p.price === null);
      if (nullPriceProduct) {
  return next(new BadRequestError(`Товар с id ${nullPriceProduct._id} не продается`));
}
    }

    // сравниваем сумму в запросе и сумму по факту
    const totalPrice = products.reduce((sum, product) => sum + (product.price ?? 0), 0);
    if (totalPrice !== orderBody.total) {
      return next(new BadRequestError('Неверная сумма заказа'));
    }

    // возвращаем успешный ответ
    return res.status(201).send({
      id: faker.string.uuid(),
      total: totalPrice
    })
  } catch (err) {
    next(err);
  }

}