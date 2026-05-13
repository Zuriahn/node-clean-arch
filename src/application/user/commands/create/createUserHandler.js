//  APP
// import { NextFunction, Request, Response } from "express";

//  SHARED
import { asyncHandler } from "../../../../shared/handlers/asyncHandler.js";

//  INFRASTRUCTURE
import { userRepository } from "../../../../infrastructure/persistence/repositories/index.js";

//  DOMAIN
import ErrorUser from "../../../../domain/exceptions/errorsUser.js";
import Address from "../../../../domain/valueObjects/address.js";
import PhoneNumber from "../../../../domain/valueObjects/phoneNumber.js";
import AuthorId from "../../../../domain/valueObjects/userId.js";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function CreateAuthorCommandHandler(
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

    await authorRepository.AddAsync({
        Id: AuthorId.Value,
        Name: body?.Name,
        Country: address.Country,
        State: address.State,
        Street: address.Street,
        Zipcode: address.Zipcode,
        PhoneNumber: phoneNumber.Value
    });

    res.status(201).json({ message: "Success creation" });
}

export default asyncHandler(CreateAuthorCommandHandler);