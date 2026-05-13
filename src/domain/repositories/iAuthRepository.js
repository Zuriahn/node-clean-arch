import { AuthDto } from "../../application/auth/common/authDto.js"
import IAuthId from "../valueObjects/authId.js";
import IUserId from "../valueObjects/userId.js";

/**
 * @interface
 */
export class iAuthRepository {
  /**
   * @returns {Promise<AuthDto[]>}
   */
  GetAllAsync() {}

  /**
   * @param {IAuthId} id
   * @returns {Promise<AuthDto>}
   */
  GetByIdAsync(id) {}

  /**
   * @param {IUserId} fkUserId
   * @returns {Promise<AuthDto>}
   */
  GetByFkUserIdAsync(fkUserId) {}

  /**
   * @param {AuthDto} auth
   * @returns {Promise<void>}
   */
  AddAsync(auth) {}

  /**
   * @param {AuthDto} auth
   * @returns {Promise<void>}
   */
  UpdateAsync(auth) {}

  /**
   * @param {AuthDto} auth
   * @returns {Promise<void>}
   */
  DeleteAsync(auth) {}
}
