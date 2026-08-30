import { Request, Response, NextFunction } from "express";
import User from "../models/user.model.js";

type Role = "user" | "admin";

export const authorize = (...allowedRoles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        return res.status(401).json({
          message: "Authentication required",
        });
      }

      const user = await User.findById(userId).select("role");

      if (!user) {
        return res.status(401).json({
          message: "User not found",
        });
      }

      if (!allowedRoles.includes(user.role as Role)) {
        return res.status(403).json({
          message: "You are not authorized to perform this action",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        message: "Authorization check failed",
        error,
      });
    }
  };
};
