import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { User } from "../models/index.js";

export const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ userName, email, password: hashed, role:"seller" });
    res.json({ id: user.id, email: user.email });
  } catch (err) { res.status(400).json({ message: err.message }); }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    console.log(" ~ user:", user)
    if (!user) return res.status(404).json({ message: "Invalid credentials" });
    const match = await bcrypt.compare(password, user.password);
    console.log(" ~ match:", match)
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, userName:user.userName }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) { res.status(400).json({ message: err.message }); }
};
