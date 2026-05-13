//  INFRASTRUCTURE
import jwt from "jsonwebtoken";

class TokenService {
  #secret = process.env.JWT_SECRET;
  #expiresIn = "24h";

  /**
   * @param {{ email: string, name: string, id: string }} payload
   * @returns {string}
   */
  GenerateToken(payload) {
    return jwt.sign(payload, this.#secret, { expiresIn: this.#expiresIn });
  }

  /**
   * @param {string} token
   * @returns {{ email: string, name: string, id: string, iat: number, exp: number }}
   */
  DecryptToken(token) {
    return jwt.verify(token, this.#secret);
  }
}

export default new TokenService();
