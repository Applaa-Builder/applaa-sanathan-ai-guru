import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  ActivityIndicator
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { colors } from '@/constants/colors';
import { HoroscopeCard } from '@/components/HoroscopeCard';
import { useAstrologyStore } from '@/store/astrologyStore';
import { zodiacSigns } from '@/constants/zodiacSigns';

export default function HoroscopeScreen() {
  const { sign } = useLocalSearchParams();
  const { dailyHoroscope, fetchDailyHoroscope } = useAstrologyStore();
  
  const [loading, setLoading] = React.useState(true);
  const [zodiacSign, setZodiacSign] = React.useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      
      // Find the zodiac sign details
      const foundSign = zodiacSigns.find(
        s => s.name.toLowerCase() === sign.toString().toLowerCase()
      );
      
      if (foundSign) {
        setZodiacSign(foundSign);
        await fetchDailyHoroscope(foundSign.name);
      }
      
      setLoading(false);
    };
    
    loadData();
  }, [sign]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading horoscope...</Text>
      </View>
    );
  }

  if (!zodiacSign || !dailyHoroscope) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Horoscope not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `${zodiacSign.name} Horoscope` }} />
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={[styles.symbolContainer, { backgroundColor: zodiacSign.color + '40' }]}>
            <Text style={styles.symbol}>{zodiacSign.symbol}</Text>
          </View>
          <Text style={styles.name}>{zodiacSign.name}</Text>
          <Text style={styles.dates}>{zodiacSign.dates}</Text>
        </View>
        
        <HoroscopeCard 
          horoscope={dailyHoroscope} 
          onReadMore={() => {}} 
          showFullContent={true}
        />
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Cosmic Advice</Text>
          <Text style={styles.adviceText}>
            The stars suggest focusing on your {dailyHoroscope.mood.toLowerCase()} energy today. 
            Embrace opportunities that align with your natural {zodiacSign.element} element. 
            Your compatibility with {dailyHoroscope.compatibility} could bring meaningful connections.
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  errorText: {
    fontSize: 18,
    color: colors.error,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  symbolContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  symbol: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  dates: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 12,
  },
  adviceText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
});