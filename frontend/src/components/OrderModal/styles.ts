import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  background-color: rgba(0, 0, 0, 0.4);
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

export const ContainerModal = styled.div`
  background-color: #fff;
  width: 480px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  border-radius: 8px;

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h1 {
      font-weight: 600;
      font-size: 24px;
    }

    button {
      background-color: transparent;
      border: none;
    }

  }

  .status-information {
      display: flex;
      flex-direction: column;
      gap: 8px;

      span {
        font-weight: 500;
        font-size: 14px;
      }

      strong {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
      }
    }
`;

export const OrderDetails = styled.div`
  display: flex;
  flex-direction: column;

  span {
    margin-bottom: 16px;
  }

  .container-image {
    height: 56px;
    width: 56px;
    display: flex;
    align-items: center;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      border-radius: 6px;
    }
  }

  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 24px;
  }
`;

export const ProductCard = styled.div`
  display: flex;
  gap: 12px;

  .product-information {

    display: flex;
    flex-direction: column;
    gap: 4px;

    strong {
      font-weight: 600;
    }

    p {
      font-size: 14px;
    }
  }
`;


export const ContainerButtons = styled.div`
  display: flex;
  flex-direction: column;

  .primary {
    background-color: #333333;
    border-radius: 48px;
    border: 0;
    color: #fff;
    padding: 12px 24px;
    align-items: center;
    justify-content: center;
  }

  .secundary {
    background-color: transparent;
    padding: 14px 24px;
    color: #D73035;
    font-weight: bold;
    border: 0;
    margin-top: 8px;
  }

  button {
    transition: all .3s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
  }

  button:hover {
    filter: brightness(130%);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.3;
  }
`;
