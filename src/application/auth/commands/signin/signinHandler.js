//  SHARED
import { asyncHandler } from "../../../../shared/handlers/asyncHandler.js";

//  INFRASTRUCTURE
import { authRepository } from "../../../../infrastructure/persistence/repositories/index.js";
import { userRepository } from "../../../../infrastructure/persistence/repositories/index.js";
import passwordHasher from "../../../../infrastructure/services/passwordHasher.js";
import tokenService from "../../../../infrastructure/services/tokenService.js";

//  DOMAIN
import ErrorAuth from "../../../../domain/exceptions/errorsAuth.js";
import IUserId from "../../../../domain/valueObjects/userId.js";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function SigninCommandHandler(req, res, next) {
  const { UserId, Password } = req.body;

  const fkUserId = new IUserId(UserId);

  const authRecord = await authRepository.GetByFkUserIdAsync(fkUserId);
  if (!authRecord) {
    throw ErrorAuth.AuthRegisterNotFound();
  }

  const passwordMatch = passwordHasher.ComparePassword(Password, authRecord.Password);
  if (!passwordMatch) {
    throw ErrorAuth.PasswordNotMatch();
  }

  const user = await userRepository.GetByIdAsync(fkUserId);
  if (!user) {
    throw ErrorAuth.AuthRegisterNotFound();
  }

  const token = tokenService.GenerateToken({
    name: user.Name,
    id: UserId,
  });

  await authRepository.UpdateAsync({
    ...authRecord,
    CurrentToken: token,
    LastTokenRefreshed: new Date(),
  });

  res.status(200).json({ token });
}

export default asyncHandler(SigninCommandHandler);
