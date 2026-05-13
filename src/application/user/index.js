import { createActions } from "./commands/create/index.js";
import { allActions } from "./queries/all/index.js";

export const commands = {
  create: createActions,
};

export const queries = {
  all: allActions,
};
