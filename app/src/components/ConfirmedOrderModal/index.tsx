import { Modal } from "react-native";
import { Text } from "../GlobalComponents/Text";
import { Container, OkButton } from "./styles";
import { CheckCircle } from "../../assets/icons/CheckCircle";

interface ConfirmedOrderModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ConfirmedOrderModal ({ visible, onClose }: ConfirmedOrderModalProps) {
  return (
    <Modal visible={visible} animationType="fade">
      <Container>
        <CheckCircle />
        <Text color="#fff" size="18" weight={600}>Pedido confirmado</Text>
        <Text color="#fff">O pedido já está na fila de produção</Text>
        <OkButton onPress={onClose}>
          <Text weight={600} color="#d73035">Ok</Text>
        </OkButton>
      </Container>
    </Modal>
  );
}