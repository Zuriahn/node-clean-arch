import { randomUUID } from "crypto";

/**
 * @typedef {Object} IAuthId
 * @property {string} value - UUID string.
 */

/**
 * @class
 * @implements {IAuthId}
 */
export default class AuthId {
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