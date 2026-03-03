import type { Types } from "mongoose";
import type { CreateOrderDTO, IOrderService, Order, UpdateOrderDTO } from "./interfaces/OrderInterface.js";
import { Order as OrderModel } from "./OrderModel.js";
import { OrderNotFound } from "../../errors/OrderNotFound.js";

export class OrderService implements IOrderService{
  async findAll(): Promise<Order[]>{
    const orders = await OrderModel.find()
    .sort({ createdAt: 1 })
    .lean<Order[]>()
    .populate("products.product");

    return orders;
  }

  async findById(id: Types.ObjectId): Promise<Order | null> {
    const order = await OrderModel.findById(id)
    .populate("products.product")
    .lean<Order>();

    return order;
  }

  async create(data: CreateOrderDTO): Promise<Order> {
    const order = await OrderModel.create(data)
    
    await order.populate("products.product")

    return order;
  }

  async update(id: Types.ObjectId, data: UpdateOrderDTO): Promise<Order | Error | null> {

    const orderExists = await OrderModel.findById(id);

    if(!orderExists){
      throw new OrderNotFound("Order not found");
    }

    const order = await OrderModel.findByIdAndUpdate(id, data, { new: true });

    return order;
  }

  async delete(id: Types.ObjectId): Promise<Order | Error> {
    const orderExists = await OrderModel.findById(id);

    if(!orderExists){
      throw new OrderNotFound("Order not found");
    }

    await OrderModel.findByIdAndDelete(id);

    return orderExists;
  }
}