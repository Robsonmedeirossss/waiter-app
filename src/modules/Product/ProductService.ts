import type { Types } from "mongoose";
import type { CreateProductDTO, IProductService, Product, UpdateProductDTO } from "./interfaces/ProductInterface.js";
import { Product as ProductModel } from "./ProductModel.js";
import { ProductNotFound } from "../../errors/ProductNotFound.js";

export class ProductService implements IProductService{
  
  async findAll(): Promise<Product[]> {
    const product = await ProductModel.find()
    .lean()
    .populate("category");

    return product;
  }

  async findById(id: Types.ObjectId): Promise<Product | null> {
    const product = await ProductModel.findById(id)
    .lean()
    .populate("category");

    return product;
  }

  async create(data: CreateProductDTO): Promise<Product> {
    const product = await ProductModel.create(data);

    return product;
    
  }

  async update(id: Types.ObjectId, data: UpdateProductDTO): Promise<Product | null> {

    const productExists = await ProductModel.findById(id).populate("category");

    if(!productExists){
      throw new ProductNotFound("Product not found");
    }
    
    const product = await ProductModel.findByIdAndUpdate(id, data, { new: true });

    return product;
  }

  async delete(id: Types.ObjectId): Promise<Product | null> {
    const productExists = await ProductModel.findById(id);

    if(!productExists){
      throw new ProductNotFound("Product not found");
    }

    await ProductModel.findByIdAndDelete(id);

    return productExists;
  }

}