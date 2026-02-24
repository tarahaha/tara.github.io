import React, { useRef } from 'react';
import {
  PanResponder,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  LayoutChangeEvent,
} from 'react-native';
import { WaveAnimation } from './WaveAnimation';

type Props = {
  autoPlay: boolean;
  intervalTime: number;
  onToggleAutoPlay: (value: boolean) => void;
  onIntervalChange: (value: number) => void;
  onPrev: () => void;
  onNext: () => void;
};

export const AutoPlayControls: React.FC<Props> = ({
  autoPlay,
  intervalTime,
  onToggleAutoPlay,
  onIntervalChange,
  onPrev,
  onNext,
}) => {
  const sliderWidth = useRef(1);

  const setByPosition = (x: number) => {
    const ratio = Math.max(0, Math.min(1, x / sliderWidth.current));
    const value = Math.round(1 + ratio * 4);
    onIntervalChange(value);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (event) => setByPosition(event.nativeEvent.locationX),
      onPanResponderMove: (event) => setByPosition(event.nativeEvent.locationX),
    })
  ).current;

  const onSliderLayout = (event: LayoutChangeEvent) => {
    sliderWidth.current = event.nativeEvent.layout.width;
  };

  const progress = ((intervalTime - 1) / 4) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.switchRow}>
        <Text style={styles.title}>自动播放</Text>
        <Switch value={autoPlay} onValueChange={onToggleAutoPlay} />
      </View>

      <WaveAnimation isActive={autoPlay} />

      <View style={styles.sliderWrapper}>
        <Text style={styles.sliderLabel}>播放间隔：{intervalTime}s</Text>
        <View style={styles.sliderTrack} onLayout={onSliderLayout} {...panResponder.panHandlers}>
          <View style={[styles.sliderFill, { width: `${progress}%` }]} />
          <View style={[styles.thumb, { left: `${progress}%` }]} />
        </View>
        <View style={styles.marks}>
          {[1, 2, 3, 4, 5].map((num) => (
            <Text key={num} style={styles.markText}>
              {num}s
            </Text>
          ))}
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.controlButton} onPress={onPrev}>
          <Text style={styles.controlText}>上一张</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={() => onToggleAutoPlay(!autoPlay)}>
          <Text style={styles.controlText}>{autoPlay ? '暂停' : '播放'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={onNext}>
          <Text style={styles.controlText}>下一张</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#f2fbff',
    borderRadius: 16,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1f3b4d',
  },
  sliderWrapper: {
    marginBottom: 12,
  },
  sliderLabel: {
    fontSize: 14,
    color: '#2f4f63',
    marginBottom: 8,
  },
  sliderTrack: {
    height: 24,
    borderRadius: 12,
    backgroundColor: '#d9eaf2',
    overflow: 'visible',
    justifyContent: 'center',
  },
  sliderFill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#90caf9',
    borderRadius: 12,
  },
  thumb: {
    position: 'absolute',
    marginLeft: -12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1976d2',
  },
  marks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  markText: {
    fontSize: 12,
    color: '#4a6572',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  controlButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: '#cfe9ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  controlText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0d47a1',
  },
});
