import { 
  CategoriesContainer,
  CenteredContainer,
  MenuContainer,
  Footer,
} from "./styles";

import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";

import { Header } from "../../components/Header";
import { Categories } from "../../components/Categories";
import { Button } from "../../components/Button";
import { Products } from "../../components/Products";
import { TableModal } from "../../components/TableModal";
import { Cart } from "../../components/Cart";
import { CartItem } from "../../types/CartItem";
import { Product } from "../../types/Product";
import { ActivityIndicator } from "react-native";
import { Empty } from "../../assets/icons/Empty";
import { Text } from "../../components/GlobalComponents/Text";
import axios from "axios";
import { Category } from "../../types/Category";
import { base_url } from "../../config/env";

export function Main () {

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTable, setSelectedTable] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([
  ]);
  const [loading, setLoading] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  function handleSaveTable (table: string) {
    setSelectedTable(table);
  }

  function handleCloseTableModal () {
    setIsModalVisible(false);
  }

  function handleResetOrder () {
    setSelectedTable("");
    setCartItems([]);
  }

  function handleAddToCart (product: Product) {

    if(!selectedTable){
      setIsModalVisible(true);
    }

    setCartItems((prevState) => {
      const itemIndex = prevState.findIndex((item) => (
        item.product._id === product._id
      ));

      const newItems = [...prevState];

      if (itemIndex < 0) {
        return newItems.concat({
          quantity: 1,
          product,
        })
      }

      const item = newItems[itemIndex];

      newItems[itemIndex] = {
        quantity: item.quantity + 1,
        product
      }

      return newItems;
      
    })
  }

  function handleDecrementToCart (productId: string) {
    setCartItems((prevState) => {
      const itemIndex = prevState.findIndex((item) => (
        item.product._id === productId
      ));

      const newItens = [...prevState];
      const item = newItens[itemIndex];

      if(item.quantity === 1) {
        newItens.splice(itemIndex, 1);
        
        return newItens;
      }

      newItens[itemIndex] = {
        product: item.product,
        quantity: item.quantity - 1
      }

      return newItens;

    })

  }

  async function handleChangeCategory (categoryId: string) {
    const route = categoryId 
      ? `${base_url}/categories/${categoryId}/products`
      : `${base_url}/products`;
    
    setIsLoadingProducts(true);

    const response = await axios.get(route);
    const { products } = response.data;

    setProducts(products);
    setIsLoadingProducts(false);
  }

  useEffect(() => {
    Promise.all([
      axios.get(`${base_url}/products`),
      axios.get(`${base_url}/categories`)
    ]).then((response) => {
      const { products } = response[0].data;
      const { categories } = response[1].data;

      setProducts(products);
      setCategories(categories);
      setLoading(false);
    })
  }, []);


return (

    <SafeAreaView 
      edges={["top"]}
      style={{flex: 1, backgroundColor: '#fafafa'}}
    >
        <Header selectedTable={selectedTable} onCancelOrder={handleResetOrder}/>
        {!loading && (
          <>
            <CategoriesContainer>
              <Categories categories={categories} onChangeCategory={handleChangeCategory}/>
            </CategoriesContainer>
            {!isLoadingProducts && (
              <>
                {products.length > 0 && (
                  <MenuContainer>
                    <Products onAddToCart={handleAddToCart} products={products}/>
                  </MenuContainer>
                )}

                {products.length <= 0 && (
                  <CenteredContainer>
                    <Empty />
                    <Text>Nenhum produto cadastrado</Text>
                  </CenteredContainer>
                )}
              </>
            )}

            {isLoadingProducts && (
              <CenteredContainer>
                <ActivityIndicator color={"#d73035"} size={"large"}/>
              </CenteredContainer>
            )}
          </>
        )}

        {loading && (
          <CenteredContainer>
            <ActivityIndicator color={"#d73035"} size={"large"}/>
          </CenteredContainer>
        )}

      <Footer>
        <SafeAreaView edges={["bottom"]}>
          {!selectedTable && (
            <Button onPress={() => setIsModalVisible(true)} loading={loading}>
              Novo Pedido
            </Button>
          )}

          {selectedTable && (
            <Cart
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onDecrementToCart={handleDecrementToCart}
              onConfirmeOrder={handleResetOrder}
              selectedTable={selectedTable}
            />
          )}
        </SafeAreaView>
      </Footer>

      <TableModal 
        isVisible={isModalVisible}
        onCloseModal={handleCloseTableModal}
        onSaveTable={handleSaveTable}
      />

    </SafeAreaView>
  );
}