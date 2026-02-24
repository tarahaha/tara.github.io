import React, { useEffect, useMemo, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { categories } from '../data/categories';
import { AutoPlayControls } from '../components/AutoPlayControls';
import { CategoryTabs } from '../components/CategoryTabs';
import { LanguageSelector } from '../components/LanguageSelector';
import { SubCategoryGrid } from '../components/SubCategoryGrid';
import { WordGrid } from '../components/WordGrid';
import { SubCategory, Word } from '../types';

export const CardScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [selectedSubCategory, setSelectedSubCategory] = useState<SubCategory | null>(null);
  const [autoPlay, setAutoPlay] = useState(false);
  const [intervalTime, setIntervalTime] = useState(2);
  const [language, setLanguage] = useState<string[]>(['en', 'zh']);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentCategory = useMemo(
    () => categories.find((category) => category.id === selectedCategory) ?? categories[0],
    [selectedCategory]
  );

  const currentWords = selectedSubCategory?.words ?? [];

  const playWord = (word: Word) => {
    const enEnabled = language.includes('en');
    const zhEnabled = language.includes('zh');

    if (!enEnabled && !zhEnabled) {
      Alert.alert('请选择语言', '请至少选择 English 或 中文');
      return;
    }

    if (enEnabled) {
      console.log('Play English:', word.english);
    }
    if (zhEnabled) {
      console.log('Play Chinese:', word.chinese);
    }

    const message =
      enEnabled && zhEnabled
        ? `${word.english} / ${word.chinese}`
        : enEnabled
          ? word.english
          : word.chinese;

    Alert.alert('模拟播放', message);
  };

  const onPressWord = (word: Word, index: number) => {
    setCurrentIndex(index);
    playWord(word);
  };

  const onNext = () => {
    if (!currentWords.length) {
      return;
    }
    const nextIndex = (currentIndex + 1) % currentWords.length;
    setCurrentIndex(nextIndex);
    playWord(currentWords[nextIndex]);
  };

  const onPrev = () => {
    if (!currentWords.length) {
      return;
    }
    const prevIndex = (currentIndex - 1 + currentWords.length) % currentWords.length;
    setCurrentIndex(prevIndex);
    playWord(currentWords[prevIndex]);
  };

  useEffect(() => {
    if (!autoPlay || !currentWords.length) {
      return;
    }
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % currentWords.length;
        playWord(currentWords[next]);
        return next;
      });
    }, intervalTime * 1000);

    return () => clearInterval(timer);
  }, [autoPlay, currentWords, intervalTime, language]);

  useEffect(() => {
    setSelectedSubCategory(null);
    setCurrentIndex(0);
    setAutoPlay(false);
  }, [selectedCategory]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Baby Language</Text>

        <CategoryTabs
          categories={categories}
          selectedCategoryId={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <LanguageSelector
          selectedLanguages={language}
          onToggleLanguage={(lang) =>
            setLanguage((prev) =>
              prev.includes(lang) ? prev.filter((item) => item !== lang) : [...prev, lang]
            )
          }
        />

        {selectedSubCategory ? (
          <>
            <View style={styles.subHeader}>
              <Text style={styles.subTitle}>
                {selectedSubCategory.emoji} {selectedSubCategory.english} / {selectedSubCategory.chinese}
              </Text>
              <Text style={styles.backText} onPress={() => setSelectedSubCategory(null)}>
                返回二级分类
              </Text>
            </View>

            <WordGrid words={currentWords} currentIndex={currentIndex} onPressWord={onPressWord} />

            <AutoPlayControls
              autoPlay={autoPlay}
              intervalTime={intervalTime}
              onToggleAutoPlay={setAutoPlay}
              onIntervalChange={setIntervalTime}
              onPrev={onPrev}
              onNext={onNext}
            />
          </>
        ) : (
          <SubCategoryGrid
            subCategories={currentCategory.subCategories}
            onSelectSubCategory={(subCategory) => {
              setSelectedSubCategory(subCategory);
              setCurrentIndex(0);
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fffdf2',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1f3b4d',
    marginBottom: 12,
  },
  subHeader: {
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#315a72',
  },
  backText: {
    fontSize: 14,
    color: '#4f7f9a',
    marginTop: 4,
    textDecorationLine: 'underline',
  },
});
