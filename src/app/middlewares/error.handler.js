import { ErrorHandler } from "../../shared/exceptions/errorHandler.js";

/**
 * @param {ErrorHandler} err
 * @param {import('express').Request} res
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export default function errorHandler(
  err, req, res, next
) {
  res.status(err.code || 500).json(err);
}
