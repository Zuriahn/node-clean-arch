//  APPLICATION
import { AuthDto } from "../../../application/auth/common/index.js";

//  INFRASTRUCTURE
import prismaContext from "../applicationDbContext.js";

//  DOMAIN
import { iAuthRepository } from "../../../domain/repositories/iAuthRepository.js";
import IAuthId from "../../../domain/valueObjects/authId.js";
import IUserId from "../../../domain/valueObjects/userId.js";

/**
 * @implements {iAuthRepository}
 * @property {import('@prisma/client').PrismaClient} prismaClient
 */
class AuthRepository {
  #prismaClient

  /**
   * @param {import('@prisma/client').PrismaClient} prismaclient
   */
  constructor(prismaclient) {
    this.#prismaClient = prismaclient
  }

  /**
   * @returns {Promise<AuthDto[]>}
   */
  async GetAllAsync() {
    return await this.#prismaClient.auth.findMany();
  }

  /**
   * @param {IAuthId} id
   * @returns {Promise<AuthDto>}
   */
  async GetByIdAsync(id) {
    return await this.#prismaClient.auth.findUnique({
      where: {
        Id: id.Value
      }
    });
  }

  /**
   * @param {IUserId} fkUserId
   * @returns {Promise<AuthDto>}
   */
  async GetByFkUserIdAsync(fkUserId) {
    return await this.#prismaClient.auth.findUnique({
      where: {
        FkUserId: fkUserId.Value
      }
    });
  }

  /**
   * @param {AuthDto} auth
   */
  async AddAsync(auth) {
    await this.#prismaClient.auth.create({ data: auth });
  }

  /**
   * @param {AuthDto} auth
   */
  async UpdateAsync(auth) {
    await this.#prismaClient.auth.update({
      where: {
        Id: auth.Id
      },
      data: auth
    })
  }

  /**
   * @param {AuthDto} auth
   */
  async DeleteAsync(auth) {
    await this.#prismaClient.auth.delete({
      where: {
        Id: auth.Id
      }
    })
  }
}

export default new AuthRepository(prismaContext);
