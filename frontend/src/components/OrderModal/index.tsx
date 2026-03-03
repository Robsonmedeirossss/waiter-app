import { Overlay, ContainerModal, OrderDetails, ProductCard, ContainerButtons } from "./styles";

import closeIcon from "../../assets/images/close-icon.svg";
import type { Order } from "../../types/Order";
import { formatCurrency } from "../../utils/formatCurrency";
import { useEffect } from "react";


interface PropsOrderModal {
  isVisible: boolean;
  order: Order | null;
  onCloseModal: () => void;
  onCancelOrder: () => void;
  onChangeStatus: () => void;
  isLoading: boolean;
}

export function OrderModal ({ isVisible, order, onCloseModal, onCancelOrder, isLoading , onChangeStatus}: PropsOrderModal) {


  const total = order?.products.reduce((total, { product, quantity }) => (
    total += quantity * product.price
  ), 0) || 0;

  function handleCloseOrderModalESC (event: KeyboardEvent) {
    if(event?.key === "Escape") {
      onCloseModal();
    }
  }

  useEffect(() => {

    window.addEventListener("keydown", handleCloseOrderModalESC);

    return () => {
      window.removeEventListener("keydown", handleCloseOrderModalESC);
    }
  });

  if (!isVisible) return null;

  return (

    <Overlay>
      <ContainerModal>
        <header>
          <h1>Mesa {order?.table}</h1>
          <button onClick={onCloseModal}><img src={closeIcon} alt="close icon" /></button>
        </header>
        <div className="status-information">
          <span>Status do Pedido</span>
          <strong>
            <span>
              {order?.status === 'WAITING' && '🕑'}
              {order?.status === 'IN_PRODUCTION' && '👩‍🍳'}
              {order?.status === 'DONE' && '✅'}
            </span>
            {order?.status === 'WAITING' && 'Fila de espera'}
            {order?.status === 'IN_PRODUCTION' && 'Em produção'}
            {order?.status === 'DONE' && 'Pronto'}
          </strong>
        </div>

        <OrderDetails>
          <span>Itens</span>
          {order?.products.map(item => (
            <ProductCard key={item._id}>
            <div className="container-image">
              <img src={`http://localhost:3000/uploads/${item.product.imagePath}`} alt="image pizza" />
            </div>
            <span>{item.quantity}x</span>
            <div className="product-information">
              <strong>{item.product.name}</strong>
              <span>{formatCurrency(item.product.price)}</span>
            </div>
          </ProductCard>
          ))}
          <footer>
            <span>Total</span>
            <strong>
              {formatCurrency(total)}
            </strong>
          </footer>
        </OrderDetails>

        <ContainerButtons>
            {order?.status !== "DONE" && (
              <button className="primary" disabled={isLoading} onClick={onChangeStatus}>
                <span>
                  {order?.status === "WAITING" && "👩‍🍳"}
                  {order?.status === "IN_PRODUCTION" && "✅"}
                </span>
                <strong>
                  {order?.status === "WAITING" && "Iniciar Produção"}
                  {order?.status === "IN_PRODUCTION" && "Concluir Pedido"}
                </strong>
            </button>
            )}
            <button className="secundary" onClick={onCancelOrder} disabled={isLoading}>
              Cancelar
            </button>
          </ContainerButtons>
      </ContainerModal>
    </Overlay>
  );
}
