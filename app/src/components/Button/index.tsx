import { ActivityIndicator } from "react-native";
import { Text } from "../GlobalComponents/Text";
import { Container } from "./styles";

interface PropsButton {
  children: React.ReactNode;
  disabled?: boolean;
  onPress: () => void;
  loading?: boolean;
}

export function Button ({ children, disabled, onPress, loading } : PropsButton) {
  return (
    <Container disabled={disabled || loading} onPress={onPress}>
      {!loading && (
        <Text color="#fff" weight={600}>
          {children}
        </Text>
      )}

      {loading && (
        <ActivityIndicator color={"#fff"}/>
      )}
    </Container>
  );
}