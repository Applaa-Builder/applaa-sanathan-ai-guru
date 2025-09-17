import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter, Redirect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { GradientButton } from '@/components/GradientButton';
import { colors } from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';

export default function WelcomeScreen() {
  const router = useRouter();
  const { isAuthenticated, enableGuestMode } = useAuthStore();

  // If user is already authenticated, redirect to home
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const handleContinueAsGuest = () => {
    enableGuestMode();
    router.replace('/(tabs)');
  };

  return (
    <LinearGradient
      colors={colors.gradientMystic}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoBackground}>
            <Text style={styles.logoSymbol}>🕉️</Text>
          </View>
        </View>
        
        <Text style={styles.title}>🕉️ Sanathan AI Guru</Text>
        <Text style={styles.subtitle}>Your Divine Guide to Ancient Vedic Wisdom</Text>
        
        <View style={styles.featureList}>
          <Text style={styles.featureItem}>🌟 Daily Vedic horoscopes & Panchang</Text>
          <Text style={styles.featureItem}>📊 Detailed Kundali (birth chart) analysis</Text>
          <Text style={styles.featureItem}>💕 Compatibility & relationship insights</Text>
          <Text style={styles.featureItem}>🔮 AI-powered spiritual guidance</Text>
          <Text style={styles.featureItem}>🌙 Moon phases & cosmic weather</Text>
        </View>
      </View>
      
      <View style={styles.buttonContainer}>
        <GradientButton
          title="Sign In"
          onPress={() => router.push('/login')}
          style={styles.button}
          fullWidth
        />
        
        <GradientButton
          title="Create Account"
          onPress={() => router.push('/signup')}
          gradientColors={['#FFFFFF', colors.backgroundSecondary]}
          textStyle={{ color: colors.primary }}
          style={styles.secondaryButton}
          fullWidth
        />

        <GradientButton
          title="Continue as Guest"
          onPress={handleContinueAsGuest}
          gradientColors={[colors.backgroundSecondary, colors.backgroundSecondary]}
          textStyle={{ color: colors.textSecondary }}
          style={styles.guestButton}
          fullWidth
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBackground: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoSymbol: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: colors.textSecondary,
    marginBottom: 32,
    textAlign: 'center',
  },
  featureList: {
    alignSelf: 'stretch',
    marginBottom: 24,
  },
  featureItem: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 12,
    lineHeight: 24,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    width: '100%',
    gap: 16,
  },
  button: {
    marginBottom: 16,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    marginBottom: 16,
  },
  guestButton: {
    borderWidth: 1,
    borderColor: colors.border,
  },
});