import express from "express";

import { commands } from "../../application/auth/index.js";

import schemaValidatorMiddleware from "../middlewares/schemaValidatorMiddleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const nameController = "/auth";
const router = express.Router();

router.post(
  "/signin",
  commands.signin.validator,
  schemaValidatorMiddleware,
  commands.signin.handler
);

router.post(
  "/signout",
  authMiddleware,
  commands.signout.validator,
  schemaValidatorMiddleware,
  commands.signout.handler
);

router.put(
  "/token",
  authMiddleware,
  commands.token.validator,
  schemaValidatorMiddleware,
  commands.token.handler
);

export default { nameController, router };
