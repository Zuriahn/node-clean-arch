import { vi, describe, test, expect, beforeEach } from "vitest";

const { mockUserRepository, mockAuthRepository } = vi.hoisted(() => ({
  mockUserRepository: { AddAsync: vi.fn() },
  mockAuthRepository: { AddAsync: vi.fn() },
}));

vi.mock("../../../infrastructure/persistence/repositories/index.js", () => ({
  userRepository: mockUserRepository,
  authRepository: mockAuthRepository,
}));

vi.mock("../../../infrastructure/services/passwordHasher.js", () => ({
  default: { HashPassword: vi.fn(() => "hashed_password") },
}));

import handler from "../../../application/user/commands/create/createUserHandler.js";

const mockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

const validBody = {
  Name: "John",
  Country: "MX",
  State: "JA",
  Street: "Main St",
  Zipcode: "45500",
  PhoneNumber: "523312345678",
  Password: "secret123",
};

describe("CreateUserCommandHandler", () => {
  let req, res, next;

  beforeEach(() => {
    vi.clearAllMocks();
    req = { body: {}, headers: {}, ip: "127.0.0.1" };
    res = mockRes();
    next = vi.fn();
  });

  test("should return 201 on valid input and create user + auth", async () => {
    req.body = validBody;

    await handler(req, res, next);

    expect(mockUserRepository.AddAsync).toHaveBeenCalledTimes(1);
    expect(mockAuthRepository.AddAsync).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: "Success creation" })
    );
    expect(next).not.toHaveBeenCalled();
  });

  test("should return 409 when address fields are missing", async () => {
    req.body = { ...validBody, Country: "" };

    await handler(req, res, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ code: 409, msgError: "Field Address is not valid" })
    );
    expect(res.status).not.toHaveBeenCalled();
  });

  test("should return 409 when phone number format is invalid", async () => {
    req.body = { ...validBody, PhoneNumber: "123" };

    await handler(req, res, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ code: 409, msgError: "Field PhoneNumber is not valid" })
    );
    expect(res.status).not.toHaveBeenCalled();
  });
});
