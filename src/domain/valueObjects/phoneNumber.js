/**
 * @typedef {Object} IPhoneNumber
 * @property {string} Value
 */

/**
 * @class
 * @implements {IPhoneNumber}
 */
class PhoneNumber {
  Value;

  #regex = /^\+?52\s?(\d{2,3})\s?\d{4}\s?\d{4}$/;
  #defaultLength = 12;

  /**
   * @param {string} value
   */
  constructor(value) {
    this.Value = value;
  }

  /**
   * @param {string} value
   * @returns {?PhoneNumber}
   */
  Create(value) {
    if (!value.match(this.#regex) || value.length != this.#defaultLength) {
      return null;
    }
    return new PhoneNumber(value);
  }
}

export default new PhoneNumber('+33 3639 6474');