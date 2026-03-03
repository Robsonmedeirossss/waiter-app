import styled from "styled-components/native";

export const Overlay = styled.KeyboardAvoidingView`
  background-color: rgba(0,0,0, 0.6);
  flex: 1;
  align-items: stretch;
  padding: 0 24px;
  justify-content: center;
`;

export const Container = styled.View`
  background-color: #fff;
  padding: 24px;
  border-radius: 8px;
  gap: 32px;
  justify-content: center;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const Form = styled.View`
  gap: 24px;
`;

export const Input = styled.TextInput`
  padding: 16px;
  border: 1px solid rgba(204, 204, 204, 1);
  border-radius: 8px;
`;
