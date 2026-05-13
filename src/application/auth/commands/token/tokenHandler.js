//  SHARED
import { asyncHandler } from "../../../../shared/handlers/asyncHandler.js";

//  INFRASTRUCTURE
import { authRepository } from "../../../../infrastructure/persistence/repositories/index.js";
import tokenService from "../../../../infrastructure/services/tokenService.js";

//  DOMAIN
import IUserId from "../../../../domain/valueObjects/userId.js";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function TokenCommandHandler(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

  const payload = tokenService.DecryptToken(token);

  const fkUserId = new IUserId(payload.id);
  const authRecord = await authRepository.GetByFkUserIdAsync(fkUserId);

  if (!authRecord) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const newToken = tokenService.GenerateToken({
    email: payload.email,
    name: payload.name,
    id: payload.id,
  });

  await authRepository.UpdateAsync({
    ...authRecord,
    CurrentToken: newToken,
    LastTokenRefreshed: new Date(),
  });

  res.status(200).json({ token: newToken });
}

export default asyncHandler(TokenCommandHandler);
