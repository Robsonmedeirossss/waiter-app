import { useState } from "react";
import type { Order } from "../../types/Order";
import { OrderModal } from "../OrderModal";
import { Container, OrdersContainer } from "./styles";
import axios from "axios";
import { env } from "../../config/env";

interface BoardProps {
  icon: string;
  title: string;
  orders: Order[];
  onCancelOrder: (orderId: string) => void;
  onChangeStatus: (orderId: string, status: Order["status"]) => void;
}

export function Board ({ icon, title, orders, onCancelOrder, onChangeStatus }: BoardProps) {

  const [isVisibleModal, setIsVisibleModal] = useState<boolean>(false);
  const [selectedOrder, setSelectedOrder] = useState<null | Order>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleOpenModal (order: Order) {
    setIsVisibleModal(true)
    setSelectedOrder(order);
  }

  function onCloseModal () {
    setIsVisibleModal(false);
    setSelectedOrder(null);
  }

  async function handleCancelOrder () {
    setIsLoading(true);
    await axios.delete(`${env.baseUrl}/orders/${selectedOrder?._id}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    onCancelOrder(selectedOrder!._id);
    onCloseModal();
  }

  async function handleChangeStatus () {
    const status = selectedOrder?.status === "WAITING"
      ? "IN_PRODUCTION"
      : "DONE";

    setIsLoading(true);
    await axios.patch(`${env.baseUrl}/orders/${selectedOrder?._id}`, { status });
    onChangeStatus(selectedOrder!._id, status);
    setIsLoading(false);
    onCloseModal();
  }

  return (
    <Container>
      <OrderModal
        isVisible={isVisibleModal}
        order={selectedOrder}
        onCloseModal={onCloseModal}
        onCancelOrder={handleCancelOrder}
        isLoading={isLoading}
        onChangeStatus={handleChangeStatus}
      />
      <header>
        <span>{icon}</span>
        <strong>{title}</strong>
        <span>({orders.length})</span>
      </header>

      {orders.length > 0 && (
        <OrdersContainer>
          {orders.map(order => (
            <button key={order._id} onClick={() => handleOpenModal(order)}>
              <strong>Mesa {order.table}</strong>
              <span>
                {order.products.length === 1
                ? "1 item"
                : `${order.products.length} itens`}
              </span>
            </button>
          ))}
        </OrdersContainer>
      )}
    </Container>
  );
}
