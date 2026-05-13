import { UserDto } from "../../application/user/common/userDto.js"
import  IUserId from "../valueObjects/userId.js";

/**
 * @interface
 */
export class iUserRepository {
  /**
   * @returns {Promise<UserDto[]>}
   */
  GetAllAsync() {}

  /**
   * @param {IUserId} id
   * @returns {Promise<UserDto>}
   */
  GetByIdAsync(id) {}

  /**
   * @param {UserDto} user
   * @returns {Promise<void>}
   */
  AddAsync(user) {}

  /**
   * @param {UserDto} user
   * @returns {Promise<void>}
   */
  UpdateAsync(user) {}

  /**
   * @param {UserDto} user
   * @returns {Promise<void>}
   */
  DeleteAsync(user) {}
}