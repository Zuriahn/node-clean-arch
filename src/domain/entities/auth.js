import IAuthId from "../valueObjects/authId.js";
import IPassword from "../valueObjects/password.js";
import IIpAddress from "../valueObjects/ipAddress.js";
import IUserId from "../valueObjects/userId.js";

/**
 * @class
 * @property {IAuthId} Id
 * @property {IPassword} Password
 * @property {IIpAddress} IpAddress
 * @property {IUserId} FkUserId
 * @property {string} LoginBrowser
 * @property {string|null} CurrentToken
 * @property {Date|null} LastTokenRefreshed
 */
class Auth {
  Id;
  Password;
  IpAddress;
  FkUserId;
  LoginBrowser;
  CurrentToken;
  LastTokenRefreshed;

  /**
   * @param {IAuthId} id
   * @param {IPassword} password
   * @param {IIpAddress} ipAddress
   * @param {IUserId} fkUserId
   * @param {string} loginBrowser
   * @param {string|null} currentToken
   * @param {Date|null} lastTokenRefreshed
   */
  constructor(id, password, ipAddress, fkUserId, loginBrowser, currentToken, lastTokenRefreshed) {
    this.Id = id;
    this.Password = password;
    this.IpAddress = ipAddress;
    this.FkUserId = fkUserId;
    this.LoginBrowser = loginBrowser;
    this.CurrentToken = currentToken;
    this.LastTokenRefreshed = lastTokenRefreshed;
  }
}

export { Auth };
