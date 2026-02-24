import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SubCategory } from '../types';

type Props = {
  subCategories: SubCategory[];
  onSelectSubCategory: (subCategory: SubCategory) => void;
};

export const SubCategoryGrid: React.FC<Props> = ({ subCategories, onSelectSubCategory }) => {
  return (
    <FlatList
      data={subCategories}
      numColumns={2}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => onSelectSubCategory(item)}>
          <Text style={styles.emoji}>{item.emoji}</Text>
          <Text style={styles.english}>{item.english}</Text>
          <Text style={styles.chinese}>{item.chinese}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    backgroundColor: '#e6f5ff',
    marginBottom: 12,
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    marginHorizontal: 4,
    minHeight: 140,
  },
  emoji: {
    fontSize: 46,
    marginBottom: 8,
  },
  english: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f4d6b',
  },
  chinese: {
    fontSize: 16,
    color: '#386b85',
    marginTop: 4,
  },
});
