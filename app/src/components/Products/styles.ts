import styled from "styled-components/native";

export const ProductContainer = styled.TouchableOpacity`
  flex-direction: row;
  gap: 16px;
`;

export const ContainerImage = styled.View`
  height: 96px;
  width: 120px;
`;

export const ProductImage = styled.Image`
  height: 100%;
  object-fit: cover;
  border-radius: 8px;

`;

export const ProductDetails = styled.View`
  flex: 1;
  gap: 8px;
  justify-content: center;
`;

export const Divider = styled.View`
  height: 1px;
  background-color: rgba(204, 204, 204, 0.3);
  margin: 24px 0;
`;

export const AddToCart = styled.TouchableOpacity`
  position: absolute;
  bottom: 0;
  right: 0;
`;