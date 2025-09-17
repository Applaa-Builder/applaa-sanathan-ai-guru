import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { colors } from '@/constants/colors';

const { width, height } = Dimensions.get('window');

interface StarFieldProps {
  starCount?: number;
}

export const StarField: React.FC<StarFieldProps> = ({ starCount = 50 }) => {
  const animatedValues = useRef(
    Array.from({ length: starCount }, () => ({
      opacity: new Animated.Value(Math.random()),
      scale: new Animated.Value(0.5 + Math.random() * 0.5),
      x: Math.random() * width,
      y: Math.random() * height,
    }))
  ).current;

  useEffect(() => {
    const animations = animatedValues.map((star, index) => {
      const twinkleAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(star.opacity, {
            toValue: 0.2 + Math.random() * 0.8,
            duration: 1000 + Math.random() * 2000,
            useNativeDriver: true,
          }),
          Animated.timing(star.opacity, {
            toValue: 0.1 + Math.random() * 0.3,
            duration: 1000 + Math.random() * 2000,
            useNativeDriver: true,
          }),
        ])
      );

      const scaleAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(star.scale, {
            toValue: 0.3 + Math.random() * 0.7,
            duration: 2000 + Math.random() * 3000,
            useNativeDriver: true,
          }),
          Animated.timing(star.scale, {
            toValue: 0.8 + Math.random() * 0.4,
            duration: 2000 + Math.random() * 3000,
            useNativeDriver: true,
          }),
        ])
      );

      return Animated.parallel([twinkleAnimation, scaleAnimation]);
    });

    animations.forEach(animation => animation.start());

    return () => {
      animations.forEach(animation => animation.stop());
    };
  }, [animatedValues]);

  return (
    <View style={styles.container} pointerEvents="none">
      {animatedValues.map((star, index) => (
        <Animated.View
          key={index}
          style={[
            styles.star,
            {
              left: star.x,
              top: star.y,
              opacity: star.opacity,
              transform: [{ scale: star.scale }],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  star: {
    position: 'absolute',
    width: 2,
    height: 2,
    backgroundColor: colors.primaryLight,
    borderRadius: 1,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 2,
  },
});