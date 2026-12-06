import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { getWeatherInfo } from '../services/weatherApi';

const days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];

export default function DailyForecast({ daily }) {
  const anim0 = useSharedValue(0);
  const anim1 = useSharedValue(0);
  const anim2 = useSharedValue(0);
  const anim3 = useSharedValue(0);
  const anim4 = useSharedValue(0);
  const anim5 = useSharedValue(0);
  const anim6 = useSharedValue(0);

  const animations = [anim0, anim1, anim2, anim3, anim4, anim5, anim6];

  useEffect(() => {
    animations.forEach((anim, index) => {
      anim.value = withDelay(
        index * 100,
        withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) })
      );
    });
  }, [daily]);

  const style0 = useAnimatedStyle(() => ({
    opacity: anim0.value,
    transform: [
      { translateY: (1 - anim0.value) * 30 },
      { scale: 0.9 + anim0.value * 0.1 },
    ],
  }));
  const style1 = useAnimatedStyle(() => ({
    opacity: anim1.value,
    transform: [
      { translateY: (1 - anim1.value) * 30 },
      { scale: 0.9 + anim1.value * 0.1 },
    ],
  }));
  const style2 = useAnimatedStyle(() => ({
    opacity: anim2.value,
    transform: [
      { translateY: (1 - anim2.value) * 30 },
      { scale: 0.9 + anim2.value * 0.1 },
    ],
  }));
  const style3 = useAnimatedStyle(() => ({
    opacity: anim3.value,
    transform: [
      { translateY: (1 - anim3.value) * 30 },
      { scale: 0.9 + anim3.value * 0.1 },
    ],
  }));
  const style4 = useAnimatedStyle(() => ({
    opacity: anim4.value,
    transform: [
      { translateY: (1 - anim4.value) * 30 },
      { scale: 0.9 + anim4.value * 0.1 },
    ],
  }));
  const style5 = useAnimatedStyle(() => ({
    opacity: anim5.value,
    transform: [
      { translateY: (1 - anim5.value) * 30 },
      { scale: 0.9 + anim5.value * 0.1 },
    ],
  }));
  const style6 = useAnimatedStyle(() => ({
    opacity: anim6.value,
    transform: [
      { translateY: (1 - anim6.value) * 30 },
      { scale: 0.9 + anim6.value * 0.1 },
    ],
  }));

  const cardStyles = [style0, style1, style2, style3, style4, style5, style6];

  if (!daily) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>پیش‌بینی ۷ روز آینده</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {daily.time.map((date, index) => {
          const dayDate = new Date(date);
          const dayName = index === 0 ? 'امروز' : days[dayDate.getDay()];
          const info = getWeatherInfo(daily.weather_code[index]);
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);

          return (
            <Animated.View key={date} style={[styles.card, cardStyles[index]]}>
              <Text style={styles.dayName}>{dayName}</Text>
              <Text style={styles.weatherIcon}>{info.icon}</Text>
              <Text style={styles.maxTemp}>{maxTemp}°</Text>
              <Text style={styles.minTemp}>{minTemp}°</Text>
            </Animated.View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  scrollContent: {
    paddingRight: 20,
  },
  card: {
    width: 90,
    height: 140,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  dayName: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
  },
  weatherIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  maxTemp: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  minTemp: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
});
