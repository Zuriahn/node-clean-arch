//  APPLICATION
import { UserDto } from "../../../application/user/common/index.js";

//INFRASTRUCTURE
import prismaContext from "../applicationDbContext.js";

//  DOMAIN
import { iUserRepository } from "../../../domain/repositories/iUserRepository.js";
import IUserId from "../../../domain/valueObjects/userId.js";

/**
 * @implements {iUserRepository}
 * @property {import('@prisma/client').PrismaClient} prismaClient
 */
class UserRepository {
    #prismaClient

    /**
     * 
     * @param {import('@prisma/client').PrismaClient} prismaclient 
     */
    constructor(prismaclient) {
        this.#prismaClient = prismaclient
    }

    /**
     * 
     * @param {IUserId} id 
     * @returns {Promise<UserDto[]>}
     */
    async GetAllAsync() {
        return await this.#prismaClient.user.findMany();
    }

    /**
     * 
     * @param {IUserId} id 
     * @returns {Promise<UserDto>}
     */
    async GetByIdAsync(id) {
        return await this.#prismaClient.user.findUnique({
            where: {
                Id: id.value
            }
        });
    }

    /**
     * 
     * @param {UserDto} user 
     */
    async AddAsync(user) {
        await this.#prismaClient.user.create({ data: user });
    }

    /**
     * 
     * @param {UserDto} user 
     */
    async UpdateAsync(user) {
        await this.#prismaClient.user.update({
            where: {
                Id: user.Id
            },
            data: user
        })
    }

    /**
     * 
     * @param {UserDto} user 
     */
    async DeleteAsync(user) {
        await this.#prismaClient.user.delete({
            where: {
                Id: user.Id
            }
        })
    }

}

export default new UserRepository(prismaContext);