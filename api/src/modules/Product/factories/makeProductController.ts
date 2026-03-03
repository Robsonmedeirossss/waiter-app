import { ProductController } from "../ProductController.js";
import { makeProductService } from "./makeProductService.js";

export function makeProductController(){
  return new ProductController(makeProductService());
}