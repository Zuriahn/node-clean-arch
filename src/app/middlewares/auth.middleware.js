//  SHARED
import { asyncHandler } from "../../shared/handlers/asyncHandler.js";

//  INFRASTRUCTURE
import { userRepository } from "../../infrastructure/persistence/repositories/index.js";
import tokenService from "../../infrastructure/services/tokenService.js";

//  DOMAIN
import ErrorAuth from "../../domain/exceptions/errorsAuth.js";
import IUserId from "../../domain/valueObjects/userId.js";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw ErrorAuth.TokenInvalid();
  }

  const token = authHeader.slice(7);

  let payload;
  try {
    payload = tokenService.DecryptToken(token);
  } catch {
    throw ErrorAuth.TokenInvalid();
  }

  const userId = new IUserId(payload.id);
  const user = await userRepository.GetByIdAsync(userId);

  if (!user) {
    throw ErrorAuth.TokenInvalid();
  }

  req.user = payload;
  next();
}

export default asyncHandler(authMiddleware);
