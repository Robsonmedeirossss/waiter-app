import type { Types } from "mongoose";

export type Category = {
  _id: Types.ObjectId;
  name: string;
  icon: string;
}

export type CreateCategoryDTO = Omit<Category, "_id">;

export interface CategoryService {
  findAll(): Promise<Category[]>;
  create(category: CreateCategoryDTO): Promise<Category>;
  findById(id: Types.ObjectId): Promise<Category | null>;
  delete(id: Types.ObjectId): Promise<Category | null>
}