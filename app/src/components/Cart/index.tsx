import {
  ContainerCartItem,
  ContainerImage,
  Image,
  ContainerQuantity,
  ProductDetails,
  Actions,
  Summary,
  ContainerPrice,
} from "./styles";

import { FlatList, TouchableOpacity } from "react-native";
import { CartItem } from "../../types/CartItem";
import { Text } from "../GlobalComponents/Text";
import { formatCurrency } from "../../utils/formatCurrency";
import { PlusCircle } from "../../assets/icons/PlusCircle";
import { MinusCircle } from "../../assets/icons/MinusCircle";
import { Button } from "../Button";
import { Product } from "../../types/Product";
import { ConfirmedOrderModal } from "../ConfirmedOrderModal";
import { useState } from "react";
import axios from "axios";
import { base_url } from "../../config/env";

export interface CartProps {
  cartItems: CartItem[];
  onAddToCart: (product: Product) => void;
  onDecrementToCart: (productId: string) => void;
  onConfirmeOrder: () => void;
  selectedTable: string;
}

export function Cart ({ cartItems, onAddToCart, onDecrementToCart, onConfirmeOrder, selectedTable }: CartProps) {


  const [isModalVisible, setIsModalVisible] = useState(false);

  const totalPriceCart = cartItems.reduce((accumulator, item) => (
    accumulator += (item.product.price * item.quantity)
  ), 0);

  async function handleConfirmeOrder () {
    const payload = {
      table: selectedTable,
      products: cartItems.map((cartItem) => ({
        quantity: cartItem.quantity,
        product: cartItem.product._id
      })),
    }
    const response = await axios.post(`${base_url}/orders`, payload);
    console.log(response.data)
    setIsModalVisible(true);
  }

    function handleCloseConfirmedModal () {
    setIsModalVisible(false);
    onConfirmeOrder();
  }

  return (
    <>
    <ConfirmedOrderModal visible={isModalVisible} onClose={handleCloseConfirmedModal}/>
     {cartItems.length > 0 && (
        <FlatList 
        data={cartItems}
        keyExtractor={cartItem => cartItem.product._id}
        renderItem={({ item: cartItem }) => (
          <ContainerCartItem>
            <ContainerImage>
              <Image 
                source={{
                  uri: `${base_url}/uploads/${cartItem.product.imagePath}`
                }}
              />
            </ContainerImage>

            <ContainerQuantity>
                <Text size="14" color="#999999">{cartItem.quantity}x</Text>
            </ContainerQuantity>

            <ProductDetails>
                <Text size="14" weight={600}>{cartItem.product.name}</Text>
                <Text size="14">{formatCurrency(cartItem.product.price)}</Text>
            </ProductDetails>

            <Actions>
                <TouchableOpacity onPress={() => onAddToCart(cartItem.product)}>
                  <PlusCircle />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onDecrementToCart(cartItem.product._id)}>
                  <MinusCircle />
                </TouchableOpacity>
            </Actions>
          </ContainerCartItem>
          )}

          style={{maxHeight: 148}}
        />
     )}

      <Summary>
        <ContainerPrice>
          {cartItems.length > 0 && (
            <>
              <Text color="#666666">Total</Text>
              <Text size="18" weight={600}>{formatCurrency(totalPriceCart)}</Text>
            </>
          )}

          {cartItems.length <= 0 && (
              <Text color="#999">Seu carrinho está vazio</Text>
          )}
        </ContainerPrice>

        <Button onPress={handleConfirmeOrder} disabled={cartItems.length === 0}>
          Confirmar Pedido
        </Button>
      </Summary>
    </>
  );
}