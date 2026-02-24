import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Word } from '../types';

type Props = {
  words: Word[];
  currentIndex: number;
  onPressWord: (word: Word, index: number) => void;
};

export const WordGrid: React.FC<Props> = ({ words, currentIndex, onPressWord }) => {
  return (
    <FlatList
      data={words}
      numColumns={3}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.contentContainer}
      columnWrapperStyle={styles.row}
      renderItem={({ item, index }) => {
        const isCurrent = index === currentIndex;
        return (
          <TouchableOpacity
            style={[styles.card, isCurrent && styles.currentCard]}
            onPress={() => onPressWord(item, index)}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.english}>{item.english}</Text>
            <Text style={styles.chinese}>{item.chinese}</Text>
          </TouchableOpacity>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    minHeight: 140,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 4,
    marginBottom: 10,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  currentCard: {
    backgroundColor: '#fff6cf',
    borderWidth: 1,
    borderColor: '#f3c655',
  },
  emoji: {
    fontSize: 48,
    lineHeight: 60,
  },
  english: {
    fontSize: 14,
    fontWeight: '700',
    color: '#32495e',
  },
  chinese: {
    fontSize: 13,
    color: '#546e7a',
  },
});
