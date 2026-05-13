import { ErrorHandler } from "../../shared/exceptions/errorHandler.js";

class ErrorAuth {
  PasswordWithBadFormat() {
    return new ErrorHandler(
      409,
      "Error validator",
      "Field Password is not valid",
      []
    );
  }

  IpAddressWithBadFormat() {
    return new ErrorHandler(
      409,
      "Error validator",
      "Field IpAddress is not valid",
      []
    );
  }

  AuthRegisterNotFound() {
    return new ErrorHandler(
      401,
      "Authentication failed",
      "Auth register not found",
      []
    );
  }

  PasswordNotMatch() {
    return new ErrorHandler(
      401,
      "Authentication failed",
      "Password not match",
      []
    );
  }

  TokenInvalid() {
    return new ErrorHandler(
      401,
      "Authentication failed",
      "Token invalid or expired",
      []
    );
  }
}

export default new ErrorAuth();
