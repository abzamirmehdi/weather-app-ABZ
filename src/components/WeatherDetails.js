import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

export default function WeatherDetails({ weather }) {
  const anim0 = useSharedValue(0);
  const anim1 = useSharedValue(0);
  const anim2 = useSharedValue(0);
  const anim3 = useSharedValue(0);

  const animations = [anim0, anim1, anim2, anim3];

  useEffect(() => {
    animations.forEach((anim, index) => {
      anim.value = withDelay(
        index * 150,
        withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) })
      );
    });
  }, [weather]);

  const style0 = useAnimatedStyle(() => ({
    opacity: anim0.value,
    transform: [
      { scale: 0.8 + anim0.value * 0.2 },
      { translateY: (1 - anim0.value) * 20 },
    ],
  }));

  const style1 = useAnimatedStyle(() => ({
    opacity: anim1.value,
    transform: [
      { scale: 0.8 + anim1.value * 0.2 },
      { translateY: (1 - anim1.value) * 20 },
    ],
  }));

  const style2 = useAnimatedStyle(() => ({
    opacity: anim2.value,
    transform: [
      { scale: 0.8 + anim2.value * 0.2 },
      { translateY: (1 - anim2.value) * 20 },
    ],
  }));

  const style3 = useAnimatedStyle(() => ({
    opacity: anim3.value,
    transform: [
      { scale: 0.8 + anim3.value * 0.2 },
      { translateY: (1 - anim3.value) * 20 },
    ],
  }));

  const cardStyles = [style0, style1, style2, style3];

  if (!weather) return null;

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `\( {hours}: \){minutes}`;
  };

  const details = [
    {
      icon: '💧',
      label: 'رطوبت',
      value: `${weather.humidity}%`,
    },
    {
      icon: '💨',
      label: 'سرعت باد',
      value: `${weather.windSpeed} km/h`,
    },
    {
      icon: '🌡️',
      label: 'فشار هوا',
      value: `${weather.pressure} hPa`,
    },
    {
      icon: '🌅',
      label: 'طلوع/غروب',
      value: `${formatTime(weather.daily.sunrise[0])} / ${formatTime(weather.daily.sunset[0])}`,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>جزئیات هوا</Text>
      <View style={styles.grid}>
        {details.map((detail, index) => (
          <Animated.View key={index} style={[styles.card, cardStyles[index]]}>
            <Text style={styles.cardIcon}>{detail.icon}</Text>
            <Text style={styles.cardLabel}>{detail.label}</Text>
            <Text style={styles.cardValue}>{detail.value}</Text>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  cardIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
