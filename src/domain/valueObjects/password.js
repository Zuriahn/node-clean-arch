/**
 * @typedef {Object} IPassword
 * @property {string} Value
 */

/**
 * @class
 * @implements {IPassword}
 */
export default  class Password {
  Value;

  #maxLength = 64;

  /**
   * @param {string} value
   */
  constructor(value) {
    this.Value = value;
  }

  /**
   * @param {string} value
   * @returns {?Password}
   */
  Create(value) {
    if (!value || value.length > this.#maxLength) {
      return null;
    }
    return new Password(value);
  }
}