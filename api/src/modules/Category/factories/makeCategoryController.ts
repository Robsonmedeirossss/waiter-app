import { CategoryController } from "../CategoryController.js";
import { makeCategoryService } from "./makeCategoryService.js";

export function makeCategoryController(){
  return new CategoryController(makeCategoryService());
}