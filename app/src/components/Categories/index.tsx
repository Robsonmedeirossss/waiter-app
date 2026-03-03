import { FlatList } from "react-native";

import { CategoryContainer, Icon } from "./styles";
import { Text } from "../GlobalComponents/Text";

import { categories } from "../../mocks/categories";
import { useState } from "react";
import { Category } from "../../types/Category";

interface CategoriesProps {
  categories: Category[];
  onChangeCategory: (categoryId: string) => void;
}

export function Categories ({ categories, onChangeCategory }: CategoriesProps) {

  const [selectedCategory, setSelectedCategory] = useState('');

  function handleSelectCategory (categoryId: string) {
    const category = selectedCategory === categoryId 
      ? "" 
      : categoryId;

    setSelectedCategory(category);
    onChangeCategory(category);
  }

  return (
    <FlatList 
      data={categories}
      keyExtractor={(categories) => categories._id}
      renderItem={({ item: category }) => {

        const isSelected = category._id === selectedCategory;

        return (
          <CategoryContainer onPress={() => handleSelectCategory(category._id)}>
            <Icon>
             <Text opacity={isSelected ? 1 : 0.4}>{category.icon}</Text>
            </Icon>
            <Text opacity={isSelected ? 1 : 0.4} numberOfLines={1}>{category.name}</Text>
        </CategoryContainer>
        );
      }}
      horizontal
      style={{paddingHorizontal: 24}}
      contentContainerStyle={{gap: 16}}
      showsHorizontalScrollIndicator={false}
    />
  );
} 