import type { Types } from "mongoose";
import type { Product } from "../../Product/interfaces/ProductInterface.js";

export type Category = {
  _id: Types.ObjectId;
  name: string;
  icon: string;
}

export type CreateCategoryDTO = Omit<Category, "_id">;

export interface CategoryService {
  findAll(): Promise<Category[]>;
  findById(id: Types.ObjectId): Promise<Category | null>;
  findProductsByCategory(id: Types.ObjectId): Promise<Product[]>
  create(category: CreateCategoryDTO): Promise<Category>;
  delete(id: Types.ObjectId): Promise<Category | null>
}