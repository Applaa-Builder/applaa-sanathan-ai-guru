import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import { useRouter } from 'expo-router';
import { Star, Sparkles, Heart, MessageCircle, Zap, Moon, Plus, Focus } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { HoroscopeCard } from '@/components/HoroscopeCard';
import { FeatureCard } from '@/components/FeatureCard';
import { StarField } from '@/components/StarField';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store/authStore';
import { useAstrologyStore } from '@/store/astrologyStore';
import { dailyHoroscopes } from '@/constants/dailyHoroscopes';

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore(state => state.user);
  const { 
    userZodiacSign, 
    dailyHoroscope, 
    fetchDailyHoroscope,
  } = useAstrologyStore();
  
  const [refreshing, setRefreshing] = React.useState(false);

  // Default to Leo if no user sign is set
  const currentSign = userZodiacSign || 'Leo';

  useEffect(() => {
    // Fetch horoscope for the user's sign
    fetchDailyHoroscope(currentSign);
  }, [currentSign]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await fetchDailyHoroscope(currentSign);
    setRefreshing(false);
  }, [currentSign]);

  const navigateToHoroscope = () => {
    router.push(`/horoscope/${currentSign.toLowerCase()}`);
  };

  return (
    <View style={styles.container}>
      <StarField starCount={30} />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
      <Text style={styles.greeting}>
        🙏 Namaste, {user?.name?.split(' ')[0] || 'Seeker'}
      </Text>
      
      <Text style={styles.subtitle}>
        Welcome to Sanathan AI Guru - Your Divine Guide to Ancient Wisdom
      </Text>
      
      {dailyHoroscope && (
        <View style={styles.horoscopeContainer}>
          <Text style={styles.horoscopeTitle}>🌟 Daily Cosmic Guidance</Text>
          <Text style={styles.horoscopeDate}>{dailyHoroscope.date}</Text>
          <Text style={styles.horoscopeContent}>
            {dailyHoroscope.content.length > 120 
              ? dailyHoroscope.content.substring(0, 120) + '...'
              : dailyHoroscope.content}
          </Text>
          <TouchableOpacity 
            style={styles.readNowButton}
            onPress={navigateToHoroscope}
            activeOpacity={0.7}
          >
            <Text style={styles.readNowText}>Read Now</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <TouchableOpacity 
        style={styles.profilePrompt}
        onPress={() => router.push('/profile')}
        activeOpacity={0.7}
      >
        <Text style={styles.profilePromptTitle}>🔮 Complete Your Spiritual Profile</Text>
        <Text style={styles.profilePromptText}>
          Add your birth details to unlock your personalized Vedic birth chart and divine insights
        </Text>
      </TouchableOpacity>
      
      <Text style={styles.sectionTitle}>🚀 Sacred Tools</Text>
      
      <View style={styles.trendingContainer}>
        <TouchableOpacity 
          style={[styles.trendingItem, { backgroundColor: colors.compatibilityBg }]}
          onPress={() => router.push('/ai-chat')}
          activeOpacity={0.7}
        >
          <View style={styles.trendingIconContainer}>
            <MessageCircle size={24} color={colors.primary} />
          </View>
          <Text style={styles.trendingTitle}>AI Guru</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.trendingItem, { backgroundColor: colors.numerologyBg }]}
          onPress={() => router.push('/cosmic-weather')}
          activeOpacity={0.7}
        >
          <View style={styles.trendingIconContainer}>
            <Zap size={24} color={colors.gold} />
          </View>
          <Text style={styles.trendingTitle}>Divine Energy</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.trendingItem, { backgroundColor: colors.moonPhasesBg }]}
          onPress={() => router.push('/moon-phases')}
          activeOpacity={0.7}
        >
          <View style={styles.trendingIconContainer}>
            <Moon size={24} color={colors.accent} />
          </View>
          <Text style={styles.trendingTitle}>Lunar Wisdom</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.sectionTitle}>🕉️ Explore Vedic Wisdom</Text>
      
      <FeatureCard
        title="Rashis (Zodiac Signs)"
        subtitle="Discover your divine celestial identity"
        backgroundColor={colors.zodiacBg}
        icon={<Star size={28} color={colors.primary} />}
        onPress={() => router.push('/zodiac/all')}
      />
      
      <FeatureCard
        title="Daily Panchang"
        subtitle="Your sacred cosmic forecast"
        backgroundColor={colors.horoscopeBg}
        icon={<Star size={28} color={colors.secondary} />}
        onPress={navigateToHoroscope}
      />
      </ScrollView>
      
      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => router.push('/ai-chat')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={colors.gradientButton}
          style={styles.fabGradient}
        >
          <MessageCircle size={24} color={'#FFFFFF'} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  horoscopeContainer: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  horoscopeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  horoscopeDate: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  horoscopeContent: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  readNowButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 25,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  readNowText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  profilePrompt: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    marginVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  profilePromptTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 8,
  },
  profilePromptText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 24,
    marginBottom: 16,
  },
  trendingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  trendingItem: {
    width: '31%',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  trendingIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  trendingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});