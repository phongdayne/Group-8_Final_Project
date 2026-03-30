import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const buildAuthResponse = (user, message) => ({
  message,
  token: generateToken(user),
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    balance: user.balance,
    role: user.role
  }
});

export const register = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;
    const age = Number(req.body.age);

    if (!name || !email || !password || !Number.isInteger(age)) {
      return res.status(400).json({
        message: "Please provide name, email, password and age"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    if (age < 1) {
      return res.status(400).json({ message: "Age must be greater than 0" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      age,
      role: "user"
    });

    return res.status(201).json(buildAuthResponse(user, "User registered successfully"));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    return res.json(buildAuthResponse(user, "Login successful"));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};