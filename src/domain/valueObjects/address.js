/**
 * @typedef {Object} IAddress
 * @property {string} Country
 * @property {string} State
 * @property {string} Street
 * @property {string} Zipcode
 */

/**
 * @class
 * @implements {IAddress}
 */
class Address {
  Country;
  State;
  Street;
  Zipcode;

  /**
   * @param {string} country
   * @param {string} state
   * @param {string} street
   * @param {string} zipcode
   */
  constructor(country, state, street, zipcode) {
    this.Country = country;
    this.State = state;
    this.Street = street;
    this.Zipcode = zipcode;
  }

  /**
   * @param {string} country
   * @param {string} state
   * @param {string} street
   * @param {string} zipcode
   * @returns {?Address}
   */
  Create(country, state, street, zipcode) {
    if (!country || !state || !street || !zipcode) {
      return null;
    }
    if (zipcode.length != 5) {
      return null;
    }
    return new Address(country, state, street, zipcode);
  }

  /**
   * @returns {string}
   */
  toString() {
    return `${this.Country}, ${this.State}, ${this.Street}, ${this.Zipcode}`;
  }
}

export default new Address('MX', 'JA', 'Tlaquepaque', '45500');