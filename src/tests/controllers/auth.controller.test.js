import { jest } from '@jest/globals';

jest.unstable_mockModule("../../services/auth.service.js", () => ({
  registerUser: jest.fn(),
  loginUser: jest.fn()
}));

jest.unstable_mockModule("../../services/email.service.js", () => ({
  sendEmail: jest.fn()
}));

const controller = await import("../../controllers/auth.controller.js");
const authService = await import("../../services/auth.service.js");

const { register, login } = controller;

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn();
  return res;
};

describe("Auth Controller", () => {
  test("register controller success", async () => {
    authService.registerUser.mockResolvedValue({
      email: "test@test.com"
    });

    const req = { body: {} };
    const res = mockRes();

    await register(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalled();
  });

  test("login controller success", async () => {
    authService.loginUser.mockResolvedValue("token");

    const req = { body: { email: "a", password: "b" } };
    const res = mockRes();

    await login(req, res);

    expect(res.json).toHaveBeenCalledWith({ token: "token" });
  });
});
