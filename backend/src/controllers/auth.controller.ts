import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const registerUser = async (req: Request, res: Response) => {
      try {
            const { name, email, password } = req.body;

            const existingUser = await User.findOne({ email });

            if (existingUser) {
                  return res.status(409).json({
                        message: "Email already registered",
                  });
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            const user = await User.create({
                  name,
                  email,
                  password: hashedPassword,
            });

            res.status(201).json({
                  message: "User registered successfully",
                  user: {
                        id: user._id,
                        name: user.name,
                        email: user.email,
                  },
            });
      } catch (error) {
            res.status(500).json({
                  message: "Failed to register user",
                  error,
            });
      }
};

export const loginUser = async (req: Request, res: Response) => {
      try {
            const { email, password } = req.body;

            const user = await User.findOne({ email });

            if (!user) {
                  return res.status(401).json({
                        message: "Invalid email or password",
                  });
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);

            if (!isPasswordValid) {
                  return res.status(401).json({
                        message: "Invalid email or password",
                  });
            }

            const token = jwt.sign(
                  { userId: user._id.toString() },
                  process.env.JWT_SECRET!,
                  { expiresIn: "1h" }
            );

            res.status(200).json({
                  message: "Login successful",
                  token,
                  user: {
                        id: user._id,
                        name: user.name,
                        email: user.email,
                  },
            });
      } catch (error) {
            res.status(500).json({
                  message: "Failed to login",
                  error,
            });
      }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch current user",
      error,
    });
  }
};

export const updateCurrentUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const { name, email } = req.body;

    const existingUser = await User.findOne({
      email,
      _id: { $ne: userId },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { name, email },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update profile",
      error,
    });
  }
};