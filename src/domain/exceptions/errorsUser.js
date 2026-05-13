import { ErrorHandler } from "../../shared/exceptions/errorHandler.js";

class ErrorUser {
  AddressWithBadFormat() {
    return new ErrorHandler(
      409,
      "Error validator",
      "Field Address is not valid",
      []
    );
  }

  PhoneNumberWithBadFormat() {
    return new ErrorHandler(
      409,
      "Error validator",
      "Field PhoneNumber is not valid",
      []
    );
  }
}

export default new ErrorUser();
