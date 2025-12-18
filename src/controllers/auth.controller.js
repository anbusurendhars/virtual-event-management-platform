import { registerUser, loginUser } from "../services/auth.service.js";
import { sendEmail } from "../services/email.service.js";

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    await sendEmail(user.email, "Welcome!", "Registration successful");
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);
    res.json({ token });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};
