import jwt from "jsonwebtoken";
import { registerUser, loginUser } from "../../services/auth.service.js";
import { users } from "../../data/store.js";
process.env.JWT_SECRET = "supersecretkey";

beforeEach(() => {
  users.length = 0;
});

describe("Auth Service", () => {
  test("should register a user", async () => {
    const user = await registerUser({
      name: "John",
      email: "john@test.com",
      password: "password",
      role: "attendee",
    });

    expect(user).toHaveProperty("id");
    expect(user.email).toBe("john@test.com");
    expect(users.length).toBe(1);
  });

  test("should not allow duplicate email", async () => {
    await registerUser({
      name: "John",
      email: "john@test.com",
      password: "password",
      role: "attendee",
    });

    await expect(
      registerUser({
        name: "Jane",
        email: "john@test.com",
        password: "password",
        role: "attendee",
      })
    ).rejects.toThrow("User already exists");
  });

  test("should login user and return JWT", async () => {
    await registerUser({
      name: "John",
      email: "john@test.com",
      password: "password",
      role: "attendee",
    });

    const token = await loginUser("john@test.com", "password");
    expect(typeof token).toBe("string");

    const decoded = jwt.decode(token);
    expect(decoded).toHaveProperty("id");
  });
});
