import type { Request, Response } from "express";
import type { IProductService } from "./interfaces/ProductInterface.js";
import mongoose, { Types } from "mongoose";
import z from "zod";
import { ProductNotFound } from "../../errors/ProductNotFound.js";

export class ProductController{

  constructor(
    private readonly producService: IProductService
  ){}

  async index(request: Request, response: Response) {
    const products = await this.producService.findAll();

    response.status(200).json({ products });
  }

  async findById(request: Request, response: Response) {
    const { id } = request.params;
    const _id = new Types.ObjectId(id);

    const product = await this.producService.findById(_id);

    response.status(200).json({ product });
  }

  async store(request: Request, response: Response) {

    const { 
      name,
      description,
      category,
    } = request.body;

    console.log(request.body.ingredients)

    const typeId = z.string()
    .refine(id => mongoose.isValidObjectId(id),
    {error: "ID is a invalid format"});

    const ingredients = request.body.ingredients 
      ? JSON.parse(request.body.ingredients)
      : [];
    const imagePath = request.file?.filename;
    const price = Number(request.body.price);

    const schema = z.object({
      name: z.string().min(1).max(100),
      description: z.string().min(1).max(1000),
      price: z.number().min(1).max(1000),
      imagePath: z.string().max(1000).default("https://pizza.com/assets/site_images/8/4kz5em436m1y7oqe.jpg"),
      ingredients: z.array(z.object({
        icon: z.string().max(3).default("🥣"),
        name: z.string().min(1).max(100)
      })),
      category: typeId,
    }).strict();

    const { success, data, error } = schema.safeParse({name, description, price, ingredients, category, imagePath});

    if(!success){
      const { fieldErrors, formErrors } = z.flattenError(error);

      return response.status(400).json({
        message: "Invalid request data",
        formErrors,
        fieldErrors
      });
    }

    try {
      const product = await this.producService.create(data);

      response.status(201).json({ product });
    } catch (error) {
      return response.status(500);
    }
  }

  async update(request: Request, response: Response) {

    const { id } = request.params;
    const _id = new Types.ObjectId(id);
    const schemaId = z.string().refine(id => mongoose.isValidObjectId(id));

    const schema = z.object({
      name: z.string().min(1).max(100).optional(),
      description: z.string().min(1).max(1000).optional(),
      price: z.number().min(1).max(1000).optional(),
      imagePath: z.string().max(1000).optional(),
      ingredients: z.array(z.object({
        icon: z.string().min(1).max(3),
        name: z.string().min(1).max(100)
      })).optional(),
      category: schemaId.optional(),
    });

    const { success, data, error } = schema.safeParse(request.body);

    if(!success){

      const { fieldErrors, formErrors } = z.flattenError(error);

      return response.status(400).json({
        message: "Invalid request data",
        formErrors,
        fieldErrors,
      });
    }

    try {
      const product = await this.producService.update(_id, data);
      return response.status(200).json({ product });
    } catch (error) {

      if(error instanceof ProductNotFound){
        return response.status(404).json({error: error.message});
      }
      response.sendStatus(500);
    }

  }

  async delete(request: Request, response: Response) {
    const { id } = request.params;
    const _id = new Types.ObjectId(id);

    try {
      const productDeleted = await this.producService.delete(_id);
      return response.status(200).json({ productDeleted });
    } catch (error) {
      if(error instanceof ProductNotFound){
        return response.status(400).json({
          error: error.message
        })
      }
      response.sendStatus(500);
    }
  }
}