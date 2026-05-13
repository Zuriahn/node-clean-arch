// import { NextFunction, Request, Response } from "express";

import { validationResult } from "express-validator";
import { asyncHandler } from "../../shared/handlers/asyncHandler.js";
import { ErrorHandler } from "../../shared/exceptions/errorHandler.js";
import { formatValidationErrors } from "../../shared/utils/formatValidatorErrors.js";

/**
 * @param {import('express').Request} res
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function schemaValidatorMiddleware(
  req, res, next
) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    next();
  } else {
    throw new ErrorHandler(
      409,
      "Validator errors",
      null,
      formatValidationErrors(result.array())
    );
  }
}

export default asyncHandler(schemaValidatorMiddleware);
