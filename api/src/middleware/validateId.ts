import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

export function  validateObjectId (request: Request, response: Response, next: NextFunction) {
    
    const { id } = request.params;

    const isValidId = mongoose.isValidObjectId(id);

    if(!isValidId) {
      return response.status(400).json({ error: "ID need to be a valid format" });
    }

    next();

  }