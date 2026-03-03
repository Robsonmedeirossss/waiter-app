import styled from "styled-components/native";

interface TextProps {
  size?: string;
  opacity?: number;
  weight?: number;
  color?: string; 
}

export const Text = styled.Text<TextProps>`
  color: ${({ color }) => color ? color : "#000"};
  opacity: ${({ opacity }) => opacity ? opacity : 1};
  font-family: ${({ weight }) => weight ? `GeneralSans-${weight}` : "GeneralSans-400"};
  font-size: ${({ size }) => size ? `${size}px` : "16px"};
`;

