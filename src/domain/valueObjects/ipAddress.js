/**
 * @typedef {Object} IIpAddress
 * @property {string} Value
 */

/**
 * @class
 * @implements {IIpAddress}
 */
export default class IpAddress {
  Value;

  #ipv4Regex = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
  #ipv6Regex = /^([0-9a-fA-F]{0,4}:){1,7}([0-9a-fA-F]{0,4}|:)$/;

  /**
   * @param {string} value
   */
  constructor(value) {
    this.Value = value;
  }

  /**
   * @param {string} value
   * @returns {?IpAddress}
   */
  Create(value) {
    if (!value) {
      return null;
    }
    if (this.#ipv4Regex.test(value)) {
      const parts = value.split(".").map(Number);
      if (parts.every(p => p >= 0 && p <= 255)) {
        return new IpAddress(value);
      }
    }
    if (this.#ipv6Regex.test(value)) {
      return new IpAddress(value);
    }
    return null;
  }
}