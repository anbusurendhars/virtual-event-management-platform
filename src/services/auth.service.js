import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { users } from "../data/store.js";

export const registerUser = async (data) => {
  const { name, email, password, role } = data;

  if (users.find((u) => u.email === email)) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    id: uuid(),
    name,
    email,
    passwordHash,
    role,
  };

  users.push(user);
  return user;
};

export const loginUser = async (email, password) => {
  const user = users.find((u) => u.email === email);
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return token;
};
