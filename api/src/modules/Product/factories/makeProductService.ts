import { ProductService } from "../ProductService.js";

export function makeProductService(){
  return new ProductService();
}