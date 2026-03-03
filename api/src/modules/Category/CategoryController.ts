import type { Request, Response } from "express";
import { Types } from "mongoose";
import z from "zod";
import type { CategoryService } from "./interfaces/CategoryInterfaces.js";
import { Product } from "../Product/ProductModel.js";


export class CategoryController{
  constructor(
    private readonly categoryService: CategoryService
  ){}

 async index(request: Request, response: Response){
  const categories = await this.categoryService.findAll();

  response.status(200).json({ categories });
 }

 async findById(request: Request, response: Response){
  const { id } = request.params;

  const _id = new Types.ObjectId(id);

  const category = await this.categoryService.findById(_id);

  response.status(200).json({ category });
 }

 async findProductsByCategory(request: Request, response: Response){
  const { id } = request.params;
  const _id = new Types.ObjectId(id);

  const products = await this.categoryService.findProductsByCategory(_id);

  return response.status(200).json({ products });
 }

 async store(request: Request, response: Response){
   const schema = z.object({
          name: z.string().min(1).max(100),
          icon: z.string().max(3).default("🍽️"),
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
      const category = await this.categoryService.create(data);
      return response.status(201).json({ category });
    } catch (error) {
       console.log(data)
      return response.status(500).json({ error: "Internal Server Error"});
     }
 }

 async delete(request: Request, response: Response){
  
  const { id } = request.params;
  
  const _id = new Types.ObjectId(id);

  const deleted = await this.categoryService.delete(_id);

  response.status(200).json({ deleted });

 }

}

