//  INFRASTRUCTURE
import bcrypt from "bcrypt";

class PasswordHasher {
  #saltRounds = 10;

  /**
   * @param {string} plainText
   * @returns {string}
   */
  HashPassword(plainText) {
    return bcrypt.hashSync(plainText, this.#saltRounds);
  }

  /**
   * @param {string} plainText
   * @param {string} hash
   * @returns {boolean}
   */
  ComparePassword(plainText, hash) {
    return bcrypt.compareSync(plainText, hash);
  }
}

export default new PasswordHasher();
