type Status = "WAITING" | "IN_PRODUCTION" | "DONE";

type Product = {
  _id: string;
  name: string;
  imagePath: string;
  price: number;
  isDeleted: boolean;
}

export interface Order {
  _id: string;
  table: string;
  status: Status;
  products: {product: Product, quantity: number, _id: string}[]
}
