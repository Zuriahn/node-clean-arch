/**
 * @typedef { (req: Request, res: Response, next: import("express").NextFunction) => Promise<void> } CommandHandler
 */

/**
 * @param {CommandHandler} handler
 * @returns {(req: Request, res: Response, next: import("express").NextFunction) => Promise<void>}
 */
export function asyncHandler(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}