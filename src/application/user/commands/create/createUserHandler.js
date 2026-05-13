//  APP
// import { NextFunction, Request, Response } from "express";

//  SHARED
import { asyncHandler } from "../../../../shared/handlers/asyncHandler.js";

//  INFRASTRUCTURE
import { userRepository } from "../../../../infrastructure/persistence/repositories/index.js";
import { authRepository } from "../../../../infrastructure/persistence/repositories/index.js";
import PasswordHasher from "../../../../infrastructure/services/passwordHasher.js";

//  DOMAIN
import ErrorUser from "../../../../domain/exceptions/errorsUser.js";
import Address from "../../../../domain/valueObjects/address.js";
import PhoneNumber from "../../../../domain/valueObjects/phoneNumber.js";
import UserId from "../../../../domain/valueObjects/userId.js";
import AuthId from "../../../../domain/valueObjects/authId.js";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function CreateUserCommandHandler(
    req, res, next
) {
    const body = req.body;

    const address = Address.Create(body?.Country, body?.State, body?.Street, body?.Zipcode);
    if (address == null) {
        throw ErrorUser.AddressWithBadFormat();
    }

    const phoneNumber = PhoneNumber.Create(body?.PhoneNumber)
    if (phoneNumber == null) {
        throw ErrorUser.PhoneNumberWithBadFormat();
    }

    const userId = UserId.Value;

    await userRepository.AddAsync({
        Id: userId,
        Name: body?.Name,
        Country: address.Country,
        State: address.State,
        Street: address.Street,
        Zipcode: address.Zipcode,
        PhoneNumber: phoneNumber.Value
    });

    const hashedPassword = PasswordHasher.HashPassword(body?.Password);
    const ipAddress = req.headers['x-forwarded-for'] || req.ip || '';
    const loginBrowser = req.headers['user-agent'] || '';

    await authRepository.AddAsync({
        Id: AuthId.Value,
        Password: hashedPassword,
        IpAddress: ipAddress,
        FkUserId: userId,
        LoginBrowser: loginBrowser,
        CurrentToken: null,
        LastTokenRefreshed: new Date(),
    });

    res.status(201).json({ data: { id: userId }, message: "Success creation" });
}

export default asyncHandler(CreateUserCommandHandler);