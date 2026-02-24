import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

type Props = {
  isActive: boolean;
};

const barCount = 5;

export const WaveAnimation: React.FC<Props> = ({ isActive }) => {
  const values = useRef(Array.from({ length: barCount }, () => new Animated.Value(0.3))).current;

  useEffect(() => {
    if (!isActive) {
      values.forEach((value) => value.setValue(0.3));
      return;
    }

    const animations = values.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 100),
          Animated.timing(value, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(value, { toValue: 0.3, duration: 350, useNativeDriver: true }),
        ])
      )
    );

    animations.forEach((animation) => animation.start());

    return () => {
      animations.forEach((animation) => animation.stop());
    };
  }, [isActive, values]);

  return (
    <View style={styles.container}>
      {values.map((value, index) => (
        <Animated.View
          key={`bar-${index}`}
          style={[styles.bar, { transform: [{ scaleY: value }] }]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 30,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 12,
  },
  bar: {
    width: 10,
    height: 28,
    borderRadius: 4,
    backgroundColor: '#4cc9f0',
    marginHorizontal: 4,
  },
});
