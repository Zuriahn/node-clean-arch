/**
 * @class
 * @extends {Error}
 * @property {number} code - HTTP status code.
 * @property {string} [msgServer] - Server message.
 * @property {string} [msgError] - Error message.
 * @property {string[]} [msgSchemaErrors] - Schema validation errors.
 */
export class ErrorHandler extends Error {
  code;
  msgServer;
  msgError;
  msgSchemaErrors;

  /**
   * @param {number} code
   * @param {string} [msgServer]
   * @param {string} [msgError]
   * @param {string[]} [msgSchemaErrors]
   */
  constructor(code, msgServer, msgError, msgSchemaErrors) {
    super(msgServer);
    this.code = code;
    this.msgServer = msgServer;
    this.msgError = msgError;
    this.msgSchemaErrors = msgSchemaErrors;
  }
}