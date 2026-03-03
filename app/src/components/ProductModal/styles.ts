import styled from "styled-components/native";

export const ImageBackground = styled.ImageBackground`
  height: 200px;
  width: 394px;
  object-fit: contain;
`;

export const ButtonClose = styled.TouchableOpacity`
  width: 32px;
  height: 32px;
  border-radius: 16px;
  position: absolute;
  right: 24px;
  top: 24px;
  background-color: rgba(0, 0, 0, 0.5);
  align-items: center;
  justify-content: center;
`;

export const MainContent = styled.View`
  flex: 1;
  background-color: #fafafa;
  padding: 32px 24px 0;
`;

export const Header = styled.View`
  margin-bottom: 24px;
  gap: 16px;
`;

export const Ingredient = styled.View`
  padding: 16px;
  border: 1px solid #CCCCCC4D;
  border-radius: 8px;
  flex-direction: row;
  gap: 20px;
  align-items: center;
`;

export const Footer = styled.View`
  background-color: #fff;
  padding: 16px 24px;
  min-height: 112px;
  justify-content: center;
`;

export const PriceContainer = styled.View``;