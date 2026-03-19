import { celebrate, Joi, Segments } from 'celebrate';

export enum Payment {
  card = 'card',
  online = 'online'
}


// схема валидации  нового заказа
const newOrderValidateSchema = Joi.object({
  payment: Joi.string().valid(...Object.values(Payment)).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  address: Joi.string().min(1).required(),
  total: Joi.number().min(0).required(),
  items: Joi.array().items(Joi.string()).min(1).required()
})

// оборачиваем схему нового заказа в celebrate
export const validateCreateOrder = celebrate({
  [Segments.BODY]: newOrderValidateSchema
});


// схема валидации нового продукта
const newProductValidateSchema = Joi.object({
  title: Joi.string().min(2).max(30).required(),
  image: Joi.object({
    fileName: Joi.string().required(),
    originalName: Joi.string().required()
  }).required(),
  category: Joi.string().required(),
  description: Joi.string().optional().allow(''),
  price: Joi.number().min(0).allow(null).default(null)
});

// оборачиваем схему нового продукта в celebrate
export const validateCreateProduct = celebrate({
  [Segments.BODY]: newProductValidateSchema
});