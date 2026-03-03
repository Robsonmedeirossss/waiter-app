import { useEffect, useState } from "react";
import type { Order } from "../../types/Order";
import { Board } from "../Board";
import { Container } from "./styles";
import axios from "axios";
import { env } from "../../config/env";
import socketIo from "socket.io-client";

export function Orders () {

  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const socket = socketIo("http://localhost:3000", {
      transports: ["websocket"],
    });

    socket.on("create@order", (order) => {
      console.log(order)
      setOrders((prevState) => prevState.concat(order));
    });

    return () => {
      socket.disconnect();
    }
  }, []);

  useEffect(() => {
    axios.get(`${env.baseUrl}/orders`)
      .then(({ data }) => {
        const { orders } = data;

        setOrders(orders);
      });

  }, []);

  const waitingOrders = orders.filter(order => order.status === "WAITING");
  const inProductionOrders = orders.filter(order => order.status === "IN_PRODUCTION");
  const doneOrders = orders.filter(order => order.status === "DONE");

  function handleCancelOrder (orderId: string) {
    setOrders((prevState) => (
      prevState.filter((order) => order._id !== orderId )
    ));
  }

  function handleChangeStatus (orderId: string, status: Order["status"]) {
    setOrders((prevState) => (
      prevState.map((order) => (
        order._id === orderId
          ? { ...order, status }
          : order
      ))
    ));
  }

  return (
    <Container>
      <Board
        icon="🕑"
        title="Fila de espera"
        orders={waitingOrders}
        onCancelOrder={handleCancelOrder}
        onChangeStatus={handleChangeStatus}
      />
      <Board
        icon="👩‍🍳"
        title="Em produção"
        orders={inProductionOrders}
        onCancelOrder={handleCancelOrder}
        onChangeStatus={handleChangeStatus}
      />
      <Board
        icon="✅"
        title="Pronto"
        orders={doneOrders}
        onCancelOrder={handleCancelOrder}
        onChangeStatus={handleChangeStatus}
      />
    </Container>
  );
}
