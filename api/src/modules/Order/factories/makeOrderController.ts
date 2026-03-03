import { OrderController } from "../OrderController.js"
import { makeOrderService } from "./makeOrderService.js";

export function makeOrderController(){
  return new OrderController(makeOrderService());
}