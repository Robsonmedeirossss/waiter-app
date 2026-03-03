import styled from "styled-components";

export const Container = styled.div`
  padding: 16px;
  border: 1px solid rgba(222, 222, 222, 0.4);
  border-radius: 8px;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;

  header {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  strong {
    font-size: 18px;
    font-weight: 600;
  }
`;

export const OrdersContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;

  button {
    height: 128px;
    background-color: #FFF;
    border: rgba(222, 222, 222, 0.4);
    gap: 4px;
    border-radius: 4px;
    transition: all.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;

    strong {
      font-weight: 500;
    }
    span {
      font-size: 14px;
      color: #666666;
    }
  }

  button:hover {
    filter: brightness(95%);
  }
`;
