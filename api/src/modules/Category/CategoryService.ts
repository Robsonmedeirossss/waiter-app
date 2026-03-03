import type { Types } from "mongoose";
import type { Category as ICategory, CreateCategoryDTO } from "./interfaces/CategoryInterfaces.js";
import { Category } from "./CategoryModel.js";
import type { CategoryService as ICategoryService } from "./interfaces/CategoryInterfaces.js";
import { CategoryNotFound } from "../../errors/CategoryNotFound.js";
import type { Product as IProducts } from "../Product/interfaces/ProductInterface.js";
import { Product } from "../Product/ProductModel.js";

export class CategoryService implements ICategoryService {

  async findAll() {
    const categories = await Category.find();

    return categories;
  }

  async findById(id: Types.ObjectId): Promise<ICategory | null> {
    const category = await Category.findById(id);

    return category;
  }

  async findProductsByCategory(id: Types.ObjectId): Promise<IProducts[]>{
    const products = await Product.find()
      .where('category')
      .equals(id);

      return products;
  }

  async create(data: CreateCategoryDTO): Promise<ICategory> {

    const category = await Category.create(data);
  
    return {
      _id: category.id,
      name: category.name,
      icon: category.icon
    }
  }

  async delete(id: Types.ObjectId): Promise<ICategory | null> {

    const categoryExists = await Category.findById(id);

     if(!categoryExists) {
      throw new CategoryNotFound("Category not found");
    }

    await Category.findByIdAndDelete(id);

    return categoryExists;
    
  }

}