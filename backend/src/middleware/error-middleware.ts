import { Request, Response, NextFunction } from "express";
import ApiError from "../utils/api-error.js";

const errorMiddleware = (
  error: Error | ApiError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: `Internal server error: ${error.message || "Something went wrong"}`,
  });
};

export default errorMiddleware;
