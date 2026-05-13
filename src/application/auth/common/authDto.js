/**
 * @class
 * @property {string} Id - UUID string.
 * @property {string} Password
 * @property {string} IpAddress
 * @property {string} FkUserId - UUID string referencing User.
 * @property {string} LoginBrowser
 * @property {string|null} CurrentToken
 * @property {Date|null} LastTokenRefreshed
 */
export class AuthDto {
  Id;
  Password;
  IpAddress;
  FkUserId;
  LoginBrowser;
  CurrentToken;
  LastTokenRefreshed;
}
