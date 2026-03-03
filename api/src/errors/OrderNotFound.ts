export class OrderNotFound extends Error{
  constructor(message: string){
    super(message);
    this.name = "OrderNotFound";
  }
}