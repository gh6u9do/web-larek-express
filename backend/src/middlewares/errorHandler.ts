import { Request, Response, NextFunction } from 'express';

type TError = Error & {
  statusCode: number
}

// централизованный обработчик ошибок
export const errorHandler = (err: TError, req: Request, res: Response, next: NextFunction) => {

  const statusCode = err.statusCode || 500;
  const message = err.message || "Возникла непредвиденная ошибка";

  // если ничего не подошло то возвращаем ошибку 500
  res.status(statusCode).send({message: message});

}