import {
  ImageBackground,
  ButtonClose,
  MainContent,
  Header,
  Ingredient,
  Footer,
  PriceContainer
} from "./styles";

import { FlatList, Modal } from "react-native";
import { Text } from "../GlobalComponents/Text";
import { Product } from "../../types/Product";
import { Close } from "../../assets/icons/Close";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatCurrency } from "../../utils/formatCurrency";
import { Button } from "../Button";
import { CartItem } from "../../types/CartItem";
import { base_url } from "../../config/env";

interface ProductModalProps {
  isVisible: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: Product) => void;
}

export function ProductModal ({ isVisible, onClose, product, onAddToCart }: ProductModalProps) {

  if (!product) return null;

  function handleAddToCart (product: Product) {
    onAddToCart(product);
    onClose();
  }

  return (
    <Modal
      animationType="slide"
      visible={isVisible}
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <ImageBackground source={{ uri: `${base_url}/uploads/${product.imagePath}`}}>
        <ButtonClose onPress={onClose}>
          <Close />  
        </ButtonClose> 
      </ImageBackground>

      <MainContent>
        <Header>
          <Text weight={600} size="18">{product.name}</Text>
          <Text color="#666666">{product.description}</Text>
        </Header>
        
        {product.ingredients.length > 0 && (
          <>
            <Text weight={600} color="#666666">Ingredientes</Text>
            <FlatList 
              data={product.ingredients}
              keyExtractor={ingredient => ingredient._id}
              renderItem={({ item: ingredient }) => (
                <Ingredient>
                  <Text>{ingredient.icon}</Text>
                  <Text>{ingredient.name}</Text>
                </Ingredient>
              )}
              style={{marginTop: 16}}
              contentContainerStyle={{gap: 4}}
              showsVerticalScrollIndicator={false}
            />
            </>
        )}
      </MainContent>

      <Footer>
        <SafeAreaView edges={["bottom"]} style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between"}}>
          <PriceContainer>
            <Text color="#666666">Preço</Text>
            <Text weight={600} size="18">{formatCurrency(product.price)}</Text>
          </PriceContainer>

          <Button onPress={() => handleAddToCart(product)}>
            Adicionar ao Pedido
          </Button>
        </SafeAreaView>  
      </Footer>
    </Modal>
  );
}