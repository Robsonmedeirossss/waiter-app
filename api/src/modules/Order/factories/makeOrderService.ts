import { OrderService } from "../OrderService.js";

export function makeOrderService(){
  return new OrderService();
}