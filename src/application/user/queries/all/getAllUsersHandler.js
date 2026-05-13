//  SHARED
import { asyncHandler } from "../../../../shared/handlers/asyncHandler.js";

//  INFRASTRUCTURE
import { userRepository } from "../../../../infrastructure/persistence/repositories/index.js";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function GetAllUsersHandler(req, res, next) {
  const params = req.query;

  const data = await userRepository.GetAllAsync();

  res.status(200).json(data);
}

export default asyncHandler(GetAllUsersHandler);