import {
  Overlay,
  Container,
  Header,
  Form,
  Input
} from "./styles";
import { Modal, TouchableOpacity } from "react-native";
import { Text } from "../GlobalComponents/Text";
import { Close } from "../../assets/icons/Close";
import { Button } from "../Button";
import { useState } from "react";

interface TableModalProps {
  isVisible?: boolean;
  onCloseModal: () => void;
  onSaveTable: (table: string) => void;
}

export function TableModal ({ isVisible, onCloseModal, onSaveTable }: TableModalProps) {

  const [table, setTable] = useState("");

  function handleSaveModal () {
    onSaveTable(table);
    onCloseModal();
    setTable("");
  }

  return (
    <Modal 
      transparent={true}
      visible={isVisible}
      animationType="fade"  
    >

      <Overlay behavior="padding">
        <Container>
          <Header>
            <Text weight={600}>Informe a mesa</Text>

            <TouchableOpacity onPress={onCloseModal}>
              <Close color="#ccc"/>
            </TouchableOpacity>
          </Header>

          <Form>
            <Input 
              placeholder="Número da mesa"
              keyboardType="number-pad"
              onChangeText={(value) => setTable(value)}
            />
            <Button 
              onPress={handleSaveModal}
              disabled={table.length === 0}
            > Salvar
            </Button>
          </Form>
          
        </Container>
      </Overlay>
    </Modal>
  );
}