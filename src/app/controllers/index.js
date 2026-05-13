import userControllerConfig from "./userController.js";
import errorHandler from "../middlewares/error.handler.js";

/**
 * 
 * @param {import('express').Application} app 
 */
export function addPresentation(app) {
    app.use(userControllerConfig.nameController, userControllerConfig.router);
    app.use(errorHandler);
}
