import styled from "styled-components/native";

export const ContainerCartItem = styled.View`
  padding: 8px 0;
  flex-direction: row;
`;

export const ContainerImage = styled.View`
  height: 40px;
  width: 48px;
`;

export const Image = styled.Image`
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
`;

export const ContainerQuantity = styled.View`
  width: 20px;
  margin-left: 12px;
`;

export const ProductDetails = styled.View`
  gap: 4px;
`;

export const Actions = styled.View`
  flex-direction: row;
  position: absolute;
  right: 0;
  top: 50%;
  align-items: center;
  gap: 24px;
`;

export const Summary = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
`;

export const ContainerPrice = styled.View`
  margin-right: 32px;
  flex: 1;
`;
