import { Container, Content, TableTag } from "./styles";
import { Text } from "../GlobalComponents/Text";
import { TouchableOpacity } from "react-native";

interface HeaderProps {
  selectedTable: string;
  onCancelOrder: () => void;
}

export function Header ({ selectedTable, onCancelOrder }: HeaderProps) {

  return (
    <Container>
      {!selectedTable && (
        <>
          <Text>Bem vindo(a) ao</Text>
          <Text weight={700}>WAITER
            <Text>APP</Text>
          </Text>
        </>
      )}

      {selectedTable && (
        <>
          <Content>
            <Text weight={600} size="24">Pedido</Text>
            <TouchableOpacity onPress={onCancelOrder}>
              <Text 
                size="14"
                weight={600}
                color="#d73035"
              >Cancelar Pedido</Text>
            </TouchableOpacity>
          </Content>
          <TableTag>
            <Text>Mesa {selectedTable}</Text>
          </TableTag>
        </>
      )}
    </Container>
  );
}