import { header } from "express-validator";

const headerValidator = header("authorization")
  .exists({ errorMessage: "Token required" })
  .notEmpty({ errorMessage: "Token required" });

export default headerValidator;
