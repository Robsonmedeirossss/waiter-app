import { ProductContainer, ContainerImage, ProductImage, ProductDetails, Divider, AddToCart } from "./styles";

import { Text } from "../GlobalComponents/Text";
import { FlatList } from "react-native";
import { formatCurrency } from "../../utils/formatCurrency";
import { PlusCircle } from "../../assets/icons/PlusCircle";
import { ProductModal } from "../ProductModal";
import { useState } from "react";
import { Product } from "../../types/Product";
import { CartItem } from "../../types/CartItem";
import { base_url } from "../../config/env";

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  products: Product[];
}

export function Products ({ onAddToCart, products }: ProductsProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<null | Product>(null);

  function handleSelectedProduct (product: Product) {
    setSelectedProduct(product);
    setIsModalVisible(true);
  }

  return (
    <>
      <ProductModal 
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        product={selectedProduct}
        onAddToCart={onAddToCart}
      />
      <FlatList 
        data={products}
        keyExtractor={product => product._id}
        renderItem={({ item: product }) => (  
          <ProductContainer onPress={() => handleSelectedProduct(product)}>
            <ContainerImage>
              <ProductImage 
                source={{
                  uri: `${base_url}/uploads/${product.imagePath}`
                }}
              />
            </ContainerImage>

            <ProductDetails>
              <Text weight={600}>{product.name}</Text>
              <Text>{product.description}</Text>
              <Text weight={600}>{formatCurrency(product.price)}</Text>
            </ProductDetails>

            <AddToCart onPress={() => onAddToCart(product)}>
              <PlusCircle />
            </AddToCart>
          </ProductContainer>
        )}
        ItemSeparatorComponent={Divider}
        showsVerticalScrollIndicator={false}
      />
    </>
  );
}