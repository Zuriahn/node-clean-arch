import { signinActions } from "./commands/signin/index.js";
import { signoutActions } from "./commands/signout/index.js";
import { tokenActions } from "./commands/token/index.js";

export const commands = {
  signin: signinActions,
  signout: signoutActions,
  token: tokenActions,
};
