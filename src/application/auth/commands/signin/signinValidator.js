import { checkSchema } from "express-validator";

const bodyValidator = checkSchema({
  UserId: {
    exists: {
      errorMessage: "Field required",
    },
    isString: {
      errorMessage: "Type incorrect",
    },
  },
  Password: {
    exists: {
      errorMessage: "Field required",
    },
    notEmpty: {
      errorMessage: "Field required",
    },
  },
});

export default bodyValidator;
