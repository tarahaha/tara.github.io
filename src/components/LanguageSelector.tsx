import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  selectedLanguages: string[];
  onToggleLanguage: (lang: 'en' | 'zh') => void;
};

const Item: React.FC<{
  checked: boolean;
  label: string;
  onPress: () => void;
}> = ({ checked, label, onPress }) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <View style={[styles.box, checked && styles.boxChecked]}>{checked ? <Text style={styles.tick}>✓</Text> : null}</View>
    <Text style={styles.label}>{label}</Text>
  </TouchableOpacity>
);

export const LanguageSelector: React.FC<Props> = ({ selectedLanguages, onToggleLanguage }) => {
  return (
    <View style={styles.container}>
      <Item
        checked={selectedLanguages.includes('en')}
        label="English"
        onPress={() => onToggleLanguage('en')}
      />
      <Item checked={selectedLanguages.includes('zh')} label="中文" onPress={() => onToggleLanguage('zh')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  item: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#a3a3a3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  boxChecked: {
    borderColor: '#ffb020',
    backgroundColor: '#ffecbf',
  },
  tick: {
    fontWeight: '700',
    color: '#a65a00',
  },
  label: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '600',
  },
});
