import { CategoryService } from "../CategoryService.js";

export function makeCategoryService(){
  return new CategoryService();
}