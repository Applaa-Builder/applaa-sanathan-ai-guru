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
import { Moon, Sun, Star, Calendar, Info } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { LinearGradient } from 'expo-linear-gradient';

interface MoonPhase {
  id: string;
  name: string;
  date: string;
  illumination: number;
  description: string;
  energy: string;
  bestFor: string[];
  emoji: string;
}

interface MoonCalendar {
  currentPhase: MoonPhase;
  upcomingPhases: MoonPhase[];
  moonSign: string;
  nextFullMoon: string;
  nextNewMoon: string;
}

export default function MoonPhasesScreen() {
  const [moonData, setMoonData] = useState<MoonCalendar | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedPhase, setSelectedPhase] = useState<MoonPhase | null>(null);

  useEffect(() => {
    loadMoonData();
  }, []);

  const loadMoonData = async () => {
    setIsLoading(true);
    
    // Simulate loading moon data
    setTimeout(() => {
      const mockMoonData: MoonCalendar = {
        currentPhase: {
          id: 'current',
          name: 'Waxing Gibbous',
          date: 'Today',
          illumination: 78,
          description: 'The moon is growing brighter, building energy toward the full moon. A time of refinement and adjustment.',
          energy: 'Building, Refining, Adjusting',
          bestFor: ['Fine-tuning plans', 'Making adjustments', 'Gathering resources', 'Building momentum'],
          emoji: '🌔'
        },
        upcomingPhases: [
          {
            id: '1',
            name: 'Full Moon',
            date: 'Dec 15, 2024',
            illumination: 100,
            description: 'Peak lunar energy. Time for manifestation, celebration, and releasing what no longer serves.',
            energy: 'Peak, Manifestation, Release',
            bestFor: ['Manifestation rituals', 'Celebrating achievements', 'Releasing old patterns', 'Charging crystals'],
            emoji: '🌕'
          },
          {
            id: '2',
            name: 'Waning Gibbous',
            date: 'Dec 18, 2024',
            illumination: 85,
            description: 'Energy begins to decrease. Perfect for gratitude, sharing wisdom, and giving back.',
            energy: 'Gratitude, Sharing, Giving',
            bestFor: ['Expressing gratitude', 'Teaching others', 'Sharing knowledge', 'Helping others'],
            emoji: '🌖'
          },
          {
            id: '3',
            name: 'Last Quarter',
            date: 'Dec 22, 2024',
            illumination: 50,
            description: 'Time for forgiveness, letting go, and breaking bad habits. Release and cleanse.',
            energy: 'Release, Forgiveness, Cleansing',
            bestFor: ['Forgiveness work', 'Breaking habits', 'Decluttering', 'Emotional release'],
            emoji: '🌗'
          },
          {
            id: '4',
            name: 'Waning Crescent',
            date: 'Dec 26, 2024',
            illumination: 25,
            description: 'Surrender and rest. Time to go within and prepare for the new cycle.',
            energy: 'Surrender, Rest, Reflection',
            bestFor: ['Meditation', 'Rest and recovery', 'Inner reflection', 'Spiritual practices'],
            emoji: '🌘'
          },
          {
            id: '5',
            name: 'New Moon',
            date: 'Dec 30, 2024',
            illumination: 0,
            description: 'New beginnings and fresh starts. Plant seeds for new intentions and goals.',
            energy: 'New Beginnings, Intention Setting',
            bestFor: ['Setting intentions', 'Starting new projects', 'Vision boarding', 'Planning ahead'],
            emoji: '🌑'
          }
        ],
        moonSign: 'Gemini',
        nextFullMoon: 'December 15, 2024',
        nextNewMoon: 'December 30, 2024'
      };

      setMoonData(mockMoonData);
      setIsLoading(false);
    }, 1200);
  };

  const getMoonIcon = (illumination: number) => {
    if (illumination === 0) return '🌑';
    if (illumination < 25) return '🌘';
    if (illumination < 50) return '🌗';
    if (illumination < 75) return '🌖';
    if (illumination < 100) return '🌔';
    return '🌕';
  };

  const getEnergyColor = (energy: string) => {
    if (energy.includes('Peak') || energy.includes('Manifestation')) return colors.secondary;
    if (energy.includes('Building') || energy.includes('New')) return colors.primary;
    if (energy.includes('Release') || energy.includes('Surrender')) return colors.accent;
    return colors.gold;
  };

  const renderPhaseCard = (phase: MoonPhase, isCurrent: boolean = false) => (
    <TouchableOpacity
      key={phase.id}
      style={[
        styles.phaseCard,
        isCurrent && styles.currentPhaseCard,
        selectedPhase?.id === phase.id && styles.selectedPhaseCard
      ]}
      onPress={() => setSelectedPhase(selectedPhase?.id === phase.id ? null : phase)}
      activeOpacity={0.7}
    >
      <View style={styles.phaseHeader}>
        <View style={styles.phaseIconContainer}>
          <Text style={styles.phaseEmoji}>{phase.emoji}</Text>
        </View>
        <View style={styles.phaseTitleContainer}>
          <Text style={[styles.phaseTitle, isCurrent && styles.currentPhaseTitle]}>
            {phase.name}
          </Text>
          <Text style={styles.phaseDate}>{phase.date}</Text>
        </View>
        <View style={styles.illuminationContainer}>
          <Text style={styles.illuminationText}>{phase.illumination}%</Text>
        </View>
      </View>

      {(selectedPhase?.id === phase.id || isCurrent) && (
        <View style={styles.phaseDetails}>
          <Text style={styles.phaseDescription}>{phase.description}</Text>
          
          <View style={styles.energyContainer}>
            <Text style={styles.energyLabel}>Energy:</Text>
            <Text style={[styles.energyText, { color: getEnergyColor(phase.energy) }]}>
              {phase.energy}
            </Text>
          </View>

          <View style={styles.bestForContainer}>
            <Text style={styles.bestForLabel}>Best for:</Text>
            <View style={styles.bestForList}>
              {phase.bestFor.map((activity, index) => (
                <View key={index} style={styles.bestForItem}>
                  <Star size={12} color={colors.gold} />
                  <Text style={styles.bestForText}>{activity}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen
          options={{
            title: 'Moon Phases',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.primary,
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size={'large'} color={colors.primary} />
          <Text style={styles.loadingText}>Tracking lunar cycles...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Moon Phases',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {moonData && (
          <>
            {/* Current Phase */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Current Moon Phase</Text>
              {renderPhaseCard(moonData.currentPhase, true)}
            </View>

            {/* Moon Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Lunar Information</Text>
              <View style={styles.infoGrid}>
                <View style={styles.infoCard}>
                  <Moon size={24} color={colors.accent} />
                  <Text style={styles.infoLabel}>Moon Sign</Text>
                  <Text style={styles.infoValue}>{moonData.moonSign}</Text>
                </View>
                <View style={styles.infoCard}>
                  <Sun size={24} color={colors.gold} />
                  <Text style={styles.infoLabel}>Next Full Moon</Text>
                  <Text style={styles.infoValue}>{moonData.nextFullMoon}</Text>
                </View>
                <View style={styles.infoCard}>
                  <Calendar size={24} color={colors.primary} />
                  <Text style={styles.infoLabel}>Next New Moon</Text>
                  <Text style={styles.infoValue}>{moonData.nextNewMoon}</Text>
                </View>
              </View>
            </View>

            {/* Upcoming Phases */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Upcoming Phases</Text>
              <Text style={styles.sectionSubtitle}>
                Tap any phase to see details and recommendations
              </Text>
              {moonData.upcomingPhases.map(phase => renderPhaseCard(phase))}
            </View>

            {/* Refresh Button */}
            <TouchableOpacity style={styles.refreshButton} onPress={loadMoonData}>
              <LinearGradient colors={colors.gradientButton} style={styles.refreshGradient}>
                <Moon size={20} color={'#FFFFFF'} />
                <Text style={styles.refreshText}>Update Moon Data</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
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
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  phaseCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currentPhaseCard: {
    borderColor: colors.primary,
    borderWidth: 2,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    elevation: 8,
  },
  selectedPhaseCard: {
    borderColor: colors.secondary,
    borderWidth: 2,
  },
  phaseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phaseIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  phaseEmoji: {
    fontSize: 28,
  },
  phaseTitleContainer: {
    flex: 1,
  },
  phaseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  currentPhaseTitle: {
    color: colors.primary,
  },
  phaseDate: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  illuminationContainer: {
    alignItems: 'center',
  },
  illuminationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.accent,
  },
  phaseDetails: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  phaseDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    marginBottom: 16,
  },
  energyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  energyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginRight: 8,
  },
  energyText: {
    fontSize: 14,
    fontWeight: '600',
  },
  bestForContainer: {
    marginBottom: 8,
  },
  bestForLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  bestForList: {
    gap: 6,
  },
  bestForItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  bestForText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 8,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  infoCard: {
    width: '31%',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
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