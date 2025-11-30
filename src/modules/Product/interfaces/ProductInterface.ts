import type { Types } from "mongoose";

type IngredientsProducts = {
  icon?: string | null;
  name?: string | null;
}

type Ingredients = IngredientsProducts[]

export type Product = {
  _id: Types.ObjectId;
  name: string;
  description: string;
  imagePath: string;
  price: number;
  ingredients: Ingredients;
  category: Types.ObjectId | string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateProductDTO = Omit<Product,"_id" | "isDeleted" | "createdAt" | "updatedAt">;

export type UpdateProductDTO = Partial<Pick<Product, "name" | "description" | "imagePath" | "ingredients" | "price" | "category">>

export interface IProductService {
  findAll(): Promise<Product[]>
  findById(id: Types.ObjectId): Promise<Product | null>
  create(product: CreateProductDTO): Promise<Product>
  update(id: Types.ObjectId, data: UpdateProductDTO): Promise<Product | null>
  delete(id: Types.ObjectId): Promise<Product | null>
}