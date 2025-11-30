import type { Types } from "mongoose";

type OrderProducts = {
  product: Types.ObjectId | string;
  quantity: number;
}

type Products = OrderProducts[];

export type Order = {
  _id: Types.ObjectId;
  table: string;
  status?: "WAITING" | "IN_PRODUCTION" | "DONE";
  products: Products;
  isDeleted: boolean,
  createdAt: Date;
  updatedAt: Date;
}

export type CreateOrderDTO = Omit<Order, "_id" | "createdAt" | "updatedAt" | "isDeleted">
export type UpdateOrderDTO = Partial<Pick<Order, "table" | "status" | "products">>

export interface IOrderService {
  findAll(): Promise<Order[]>;
  create(data: CreateOrderDTO): Promise<Order>;
  findById(id: Types.ObjectId): Promise<Order | null>;
  update(id: Types.ObjectId, data: UpdateOrderDTO): Promise<Order | Error | null>;
  delete(id: Types.ObjectId): Promise<Order | Error>;
}