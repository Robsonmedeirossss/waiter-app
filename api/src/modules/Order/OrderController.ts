import type { Request, Response } from "express";
import type { IOrderService } from "./interfaces/OrderInterface.js";
import mongoose, { Types } from "mongoose";
import z from "zod";
import { OrderNotFound } from "../../errors/OrderNotFound.js";
import { io } from "../../index.js";

export class OrderController{
  constructor(
    private readonly orderService: IOrderService
  ){}

  async index(request: Request, response: Response) {
    
    try {
      const orders = await this.orderService.findAll();
      response.status(200).json({ orders });
    } catch (error) {
      response.sendStatus(500);
    }
  }

  async findById(request: Request, response: Response) {
    const { id } = request.params;
    const _id = new Types.ObjectId(id);

    try {
      const order = await this.orderService.findById(_id);
      response.status(200).json({ order });
    } catch (error) {
      response.sendStatus(500);
    }
  }

  async store(request: Request, response: Response) {

    const mongoId = z.string().refine(id => mongoose.isValidObjectId(id));

    const schema = z.object({
      table: z.string().min(1).max(100),
      status: z.enum(["WAITING", "IN_PRODUCTION", "DONE"]).default("WAITING"),
      products: z.array(z.object({
        product: mongoId,
        quantity: z.number().max(100).default(1)
      }))
    }).strict();

    const { success, data, error } = schema.safeParse(request.body);

    if(!success){
      const { formErrors, fieldErrors } = z.flattenError(error);
      return response.json({
        message: "Invalid request data",
        formErrors,
        fieldErrors,
      });
    }

    try {
      const order = await this.orderService.create(data);
      io.emit("create@order", order);
      return response.status(201).json({ order });
    } catch (error) {
      return response.sendStatus(500);
    }

  }

  async update(request: Request, response: Response) {
    const { id } = request.params;
    const _id = new Types.ObjectId(id);
    const mongoId = z.string().refine(id => mongoose.isValidObjectId(id));

    const schema = z.object({
      table: z.string().min(1).max(100).optional(),
      status: z.enum(["WAITING", "IN_PRODUCTION", "DONE"]).optional(),
      products: z.array(z.object({
        product: mongoId,
        quantity: z.number().min(1).max(100)
      })).optional(),
    }).strict();

    const { success, data, error } = schema.safeParse(request.body);

    if(!success){
      const { fieldErrors, formErrors } = z.flattenError(error);
      return response.status(400).json({
        message: "Invalid request data",
        formErrors,
        fieldErrors
      });
    }

    try {
      const order = await this.orderService.update(_id, data);
      return response.status(200).json({ order });
    } catch (error) {
      if(error instanceof OrderNotFound){
        return response.status(404).json({
          error: error.message,
        });
      }
      response.sendStatus(500);
    }
  }

  async delete(request: Request, response: Response) {
    const { id } = request.params;
    const _id = new Types.ObjectId(id);

    try {
      const orderDeleted = await this.orderService.delete(_id);
      return response.status(200).json({ orderDeleted });
    } catch (error) {
      if(error instanceof OrderNotFound){
        return response.status(404).json(
          { error: error.message }
        );
      }
      response.sendStatus(500);
    }
  }
}