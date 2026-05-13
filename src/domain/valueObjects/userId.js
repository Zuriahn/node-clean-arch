import { randomUUID } from "crypto";

/**
 * @typedef {Object} IUserId
 * @property {string} value - UUID string.
 */

/**
 * @class
 * @implements {IUserId}
 */
class UserId {
  /** @private @readonly */
  #value;

  /**
   * @param {string} [value]
   */
  constructor(value) {
    this.#value = value ?? randomUUID();
  }

  /**
   * @type {string}
   * @readonly
   */
  get Value() {
    return this.#value;
  }

  /**
   * @returns {string}
   */
  toString() {
    return this.#value;
  }
}

export default new UserId();