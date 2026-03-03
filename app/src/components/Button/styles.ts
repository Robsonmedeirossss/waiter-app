import styled from "styled-components/native";

export const Container = styled.TouchableOpacity`
  background-color: ${({ disabled }) => disabled ? "#ccc" : "#d73035"};
  padding: 14px 28px;
  border-radius: 44px;
  align-items: center;
  justify-content: center;
`;