import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Category } from '../types';

type Props = {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
};

export const CategoryTabs: React.FC<Props> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <View style={styles.wrapper}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;
          return (
            <TouchableOpacity
              key={category.id}
              style={[styles.tab, isSelected && styles.tabActive]}
              onPress={() => onSelectCategory(category.id)}
            >
              <Text style={[styles.tabText, isSelected && styles.tabTextActive]}>{category.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  tab: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#fff6cc',
    marginRight: 10,
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: '#ffd96a',
  },
  tabText: {
    fontSize: 15,
    color: '#7c6400',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#5b4600',
  },
});
