import { errorLogger, requestLogger } from './middlewares/logger';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';

// импортируем роутер товара
import { productRouter } from './routes/product';
import { orderRouter } from './routes/order';
import { errors } from 'celebrate';
import { errorHandler } from './middlewares/errorHandler';

dotenv.config();


// получаем значение порта
const {PORT = 3000} = process.env;

// создаем сервер
const app = express();

// подключаемся к бд
const {DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek'} = process.env;
mongoose.connect(String(DB_ADDRESS));

// решаем проблему совместного использования ресурсов
app.use(cors());

// подключаем middlware для чтения json в запросах
app.use(express.json());

// раздаем статичные изображения
app.use(express.static(path.join(__dirname, 'public')))

// подключаем логгер всех запросов
app.use(requestLogger);

// подключаем роутер продуктов
app.use('/product', productRouter);
// подключаем роутер заказов
app.use('/order', orderRouter);

// читаем celebrate ошибки
app.use(errors());

// логируем все ошибки
app.use(errorLogger);

// обрабатываем все ошибки
app.use(errorHandler);

// прослушиваем порт из .env
app.listen(PORT, () => {
    console.log("Server is working at port " + PORT);
})