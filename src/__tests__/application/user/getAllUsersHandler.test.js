import { vi, describe, test, expect, beforeEach } from "vitest";

const { mockUserRepository } = vi.hoisted(() => ({
  mockUserRepository: { GetAllAsync: vi.fn() },
}));

vi.mock("../../../infrastructure/persistence/repositories/index.js", () => ({
  userRepository: mockUserRepository,
}));

import handler from "../../../application/user/queries/all/getAllUsersHandler.js";

const mockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

const mockUsers = [
  { Id: "uuid-1", Name: "Alice", Country: "MX" },
  { Id: "uuid-2", Name: "Bob", Country: "US" },
];

describe("GetAllUsersHandler", () => {
  let req, res, next;

  beforeEach(() => {
    vi.clearAllMocks();
    req = { query: {} };
    res = mockRes();
    next = vi.fn();
  });

  test("should return 200 with user list", async () => {
    mockUserRepository.GetAllAsync.mockResolvedValue(mockUsers);

    await handler(req, res, next);

    expect(mockUserRepository.GetAllAsync).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(mockUsers);
    expect(next).not.toHaveBeenCalled();
  });

  test("should return 200 with empty array when no users exist", async () => {
    mockUserRepository.GetAllAsync.mockResolvedValue([]);

    await handler(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([]);
    expect(next).not.toHaveBeenCalled();
  });
});
