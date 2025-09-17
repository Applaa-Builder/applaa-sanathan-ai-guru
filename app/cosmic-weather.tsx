import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { 
  Zap, 
  Sun, 
  Moon, 
  Star, 
  CloudLightning, 
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { LinearGradient } from 'expo-linear-gradient';

interface CosmicEvent {
  id: string;
  title: string;
  description: string;
  intensity: 'low' | 'medium' | 'high';
  type: 'planetary' | 'lunar' | 'solar' | 'astrological';
  date: string;
  impact: string;
}

interface EnergyReading {
  overall: number;
  love: number;
  career: number;
  health: number;
  creativity: number;
}

export default function CosmicWeatherScreen() {
  const [cosmicEvents, setCosmicEvents] = useState<CosmicEvent[]>([]);
  const [energyReading, setEnergyReading] = useState<EnergyReading | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadCosmicWeather();
  }, []);

  const loadCosmicWeather = async () => {
    setIsLoading(true);
    
    // Simulate loading cosmic data
    setTimeout(() => {
      const mockEvents: CosmicEvent[] = [
        {
          id: '1',
          title: 'Mercury Retrograde',
          description: 'Communication and technology may face disruptions. A time for reflection and reviewing past decisions.',
          intensity: 'high',
          type: 'planetary',
          date: 'Today - Next 3 weeks',
          impact: 'Communication, Travel, Technology'
        },
        {
          id: '2',
          title: 'Full Moon in Scorpio',
          description: 'Intense emotional energy and transformation. Perfect time for releasing what no longer serves you.',
          intensity: 'medium',
          type: 'lunar',
          date: 'Tomorrow',
          impact: 'Emotions, Transformation, Intuition'
        },
        {
          id: '3',
          title: 'Venus Trine Jupiter',
          description: 'Harmonious energy for love, abundance, and creative pursuits. Opportunities for growth and expansion.',
          intensity: 'medium',
          type: 'planetary',
          date: 'This Weekend',
          impact: 'Love, Abundance, Creativity'
        },
        {
          id: '4',
          title: 'Solar Flare Activity',
          description: 'Increased solar activity may heighten sensitivity and psychic abilities. Stay grounded.',
          intensity: 'low',
          type: 'solar',
          date: 'Next Week',
          impact: 'Energy, Sensitivity, Intuition'
        }
      ];

      const mockEnergyReading: EnergyReading = {
        overall: 75,
        love: 82,
        career: 68,
        health: 71,
        creativity: 89
      };

      setCosmicEvents(mockEvents);
      setEnergyReading(mockEnergyReading);
      setIsLoading(false);
    }, 1500);
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'high': return colors.secondary;
      case 'medium': return colors.gold;
      case 'low': return colors.accent;
      default: return colors.textSecondary;
    }
  };

  const getIntensityIcon = (intensity: string) => {
    switch (intensity) {
      case 'high': return <CloudLightning size={20} color={getIntensityColor(intensity)} />;
      case 'medium': return <Zap size={20} color={getIntensityColor(intensity)} />;
      case 'low': return <Sparkles size={20} color={getIntensityColor(intensity)} />;
      default: return <Star size={20} color={getIntensityColor(intensity)} />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'planetary': return <Star size={24} color={colors.primary} />;
      case 'lunar': return <Moon size={24} color={colors.accent} />;
      case 'solar': return <Sun size={24} color={colors.gold} />;
      case 'astrological': return <Sparkles size={24} color={colors.secondary} />;
      default: return <Star size={24} color={colors.primary} />;
    }
  };

  const getEnergyTrend = (value: number) => {
    if (value >= 80) return <TrendingUp size={16} color={colors.success} />;
    if (value >= 60) return <Minus size={16} color={colors.gold} />;
    return <TrendingDown size={16} color={colors.error} />;
  };

  const renderEnergyCard = (title: string, value: number, color: string) => (
    <View style={styles.energyCard}>
      <Text style={styles.energyTitle}>{title}</Text>
      <View style={styles.energyValueContainer}>
        <Text style={[styles.energyValue, { color }]}>{value}%</Text>
        {getEnergyTrend(value)}
      </View>
      <View style={styles.energyBarContainer}>
        <View style={styles.energyBarBackground}>
          <LinearGradient
            colors={[color, `${color}80`]}
            style={[styles.energyBarFill, { width: `${value}%` }]}
          />
        </View>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen
          options={{
            title: 'Cosmic Weather',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.primary,
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size={'large'} color={colors.primary} />
          <Text style={styles.loadingText}>Reading cosmic energies...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Cosmic Weather',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Energy Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Energy Reading</Text>
          <View style={styles.energyGrid}>
            {energyReading && (
              <>
                {renderEnergyCard('Overall', energyReading.overall, colors.primary)}
                {renderEnergyCard('Love', energyReading.love, colors.secondary)}
                {renderEnergyCard('Career', energyReading.career, colors.gold)}
                {renderEnergyCard('Health', energyReading.health, colors.success)}
                {renderEnergyCard('Creativity', energyReading.creativity, colors.accent)}
              </>
            )}
          </View>
        </View>

        {/* Cosmic Events */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Cosmic Events</Text>
          {cosmicEvents.map((event) => (
            <View key={event.id} style={styles.eventCard}>
              <View style={styles.eventHeader}>
                <View style={styles.eventIconContainer}>
                  {getTypeIcon(event.type)}
                </View>
                <View style={styles.eventTitleContainer}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventDate}>{event.date}</Text>
                </View>
                <View style={styles.intensityContainer}>
                  {getIntensityIcon(event.intensity)}
                </View>
              </View>
              
              <Text style={styles.eventDescription}>{event.description}</Text>
              
              <View style={styles.eventFooter}>
                <Text style={styles.impactLabel}>Affects:</Text>
                <Text style={styles.impactText}>{event.impact}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Refresh Button */}
        <TouchableOpacity style={styles.refreshButton} onPress={loadCosmicWeather}>
          <LinearGradient colors={colors.gradientButton} style={styles.refreshGradient}>
            <Sparkles size={20} color={'#FFFFFF'} />
            <Text style={styles.refreshText}>Refresh Cosmic Reading</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: colors.textSecondary,
    fontSize: 16,
    marginTop: 16,
    fontStyle: 'italic',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 16,
  },
  energyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  energyCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  energyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  energyValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  energyValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  energyBarContainer: {
    height: 6,
  },
  energyBarBackground: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  energyBarFill: {
    height: 6,
    borderRadius: 3,
  },
  eventCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  eventTitleContainer: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  eventDate: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  intensityContainer: {
    padding: 8,
  },
  eventDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    marginBottom: 16,
  },
  eventFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  impactLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginRight: 8,
  },
  impactText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  refreshButton: {
    margin: 16,
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 32,
  },
  refreshGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  refreshText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});