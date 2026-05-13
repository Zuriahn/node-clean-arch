import express from "express";

import { commands, queries } from "../../application/user/index.js";

import schemaValidatorMiddleware from "../middlewares/schemaValidatorMiddleware.js";

const nameController = "/user";
const router = express.Router();

router.get(
  `/all`,
  queries.all.validator,
  schemaValidatorMiddleware,
  queries.all.handler
);

router.post(
  "/",
  commands.create.validator,
  schemaValidatorMiddleware,
  commands.create.handler
);

export default { nameController, router };
