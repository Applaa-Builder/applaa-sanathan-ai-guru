import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';
import { useAstrologyStore } from '@/store/astrologyStore';
import { GradientButton } from '@/components/GradientButton';
import { Sun, Moon, ArrowUp } from 'lucide-react-native';

export default function BirthChartScreen() {
  const router = useRouter();
  const { user, isAuthenticated, guestMode, disableGuestMode } = useAuthStore();
  const { birthChart, generateBirthChart } = useAstrologyStore();
  
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const loadBirthChart = async () => {
      // If user has birth details but no birth chart, generate one
      if (user?.birthDetails && !birthChart) {
        setLoading(true);
        const { date, time, location } = user.birthDetails;
        await generateBirthChart(date, time, location);
        setLoading(false);
      }
    };
    
    loadBirthChart();
  }, [user?.birthDetails]);

  const handleAuthPrompt = () => {
    Alert.alert(
      "Authentication Required",
      "Please sign in or create an account to generate your personal birth chart.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Sign In",
          onPress: () => {
            if (guestMode) {
              disableGuestMode();
            }
            router.push('/(auth)/login');
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Generating your birth chart...</Text>
      </View>
    );
  }

  if (!isAuthenticated && !birthChart) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Birth Chart Not Available</Text>
        <Text style={styles.emptyText}>
          Please sign in and add your birth details to generate your personal birth chart.
        </Text>
        <GradientButton
          title="Sign In"
          onPress={handleAuthPrompt}
          style={styles.button}
        />
      </View>
    );
  }

  if (!birthChart) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Birth Chart Not Available</Text>
        <Text style={styles.emptyText}>
          Please add your birth details in your profile to generate your birth chart.
        </Text>
        <GradientButton
          title="Go to Profile"
          onPress={() => router.push('/profile')}
          style={styles.button}
        />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: "Birth Chart" }} />
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Your Birth Chart</Text>
          <Text style={styles.chartSubtitle}>
            Based on {birthChart.date} at {birthChart.time} in {birthChart.location}
          </Text>
        </View>
        
        <View style={styles.chartImageContainer}>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartPlaceholderText}>Birth Chart Visualization</Text>
          </View>
        </View>
        
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
            onPress={() => setActiveTab('overview')}
          >
            <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
              Overview
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'planets' && styles.activeTab]}
            onPress={() => setActiveTab('planets')}
          >
            <Text style={[styles.tabText, activeTab === 'planets' && styles.activeTabText]}>
              Planets
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'houses' && styles.activeTab]}
            onPress={() => setActiveTab('houses')}
          >
            <Text style={[styles.tabText, activeTab === 'houses' && styles.activeTabText]}>
              Houses
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'aspects' && styles.activeTab]}
            onPress={() => setActiveTab('aspects')}
          >
            <Text style={[styles.tabText, activeTab === 'aspects' && styles.activeTabText]}>
              Aspects
            </Text>
          </TouchableOpacity>
        </View>
        
        {activeTab === 'overview' && (
          <View style={styles.tabContent}>
            <View style={styles.signRow}>
              <View style={styles.signIconContainer}>
                <Sun size={24} color={colors.secondary} />
              </View>
              <View style={styles.signInfo}>
                <Text style={styles.signLabel}>Sun Sign</Text>
                <Text style={styles.signValue}>{birthChart.sunSign}</Text>
                <Text style={styles.signDescription}>
                  Your core identity and conscious self
                </Text>
              </View>
            </View>
            
            <View style={styles.signRow}>
              <View style={styles.signIconContainer}>
                <Moon size={24} color={colors.primaryDark} />
              </View>
              <View style={styles.signInfo}>
                <Text style={styles.signLabel}>Moon Sign</Text>
                <Text style={styles.signValue}>{birthChart.moonSign}</Text>
                <Text style={styles.signDescription}>
                  Your emotional nature and subconscious
                </Text>
              </View>
            </View>
            
            <View style={styles.signRow}>
              <View style={styles.signIconContainer}>
                <ArrowUp size={24} color={colors.secondary} />
              </View>
              <View style={styles.signInfo}>
                <Text style={styles.signLabel}>Rising Sign (Ascendant)</Text>
                <Text style={styles.signValue}>{birthChart.ascendant}</Text>
                <Text style={styles.signDescription}>
                  Your outward demeanor and approach to the world
                </Text>
              </View>
            </View>
            
            <Text style={styles.overviewText}>
              Your birth chart reveals a {birthChart.sunSign} Sun, giving you a strong sense of 
              identity and purpose. With a {birthChart.moonSign} Moon, your emotional landscape 
              is characterized by sensitivity and intuition. Your {birthChart.ascendant} Ascendant 
              shapes how others perceive you initially.
            </Text>
          </View>
        )}
        
        {activeTab === 'planets' && (
          <View style={styles.tabContent}>
            {Object.entries(birthChart.planets).map(([planet, data]: [string, any]) => (
              <View key={planet} style={styles.planetRow}>
                <Text style={styles.planetName}>{planet.charAt(0).toUpperCase() + planet.slice(1)}</Text>
                <View style={styles.planetDetails}>
                  <Text style={styles.planetSign}>{data.sign}</Text>
                  <Text style={styles.planetHouse}>House {data.house}</Text>
                  <Text style={styles.planetDegree}>{data.degree}°</Text>
                </View>
              </View>
            ))}
          </View>
        )}
        
        {activeTab === 'houses' && (
          <View style={styles.tabContent}>
            {Object.entries(birthChart.houses).map(([house, sign]: [string, any]) => (
              <View key={house} style={styles.houseRow}>
                <Text style={styles.houseNumber}>
                  House {house.replace('first', '1').replace('second', '2').replace('third', '3').replace('fourth', '4').replace('fifth', '5').replace('sixth', '6').replace('seventh', '7').replace('eighth', '8').replace('ninth', '9').replace('tenth', '10').replace('eleventh', '11').replace('twelfth', '12')}
                </Text>
                <Text style={styles.houseSign}>{sign}</Text>
              </View>
            ))}
          </View>
        )}
        
        {activeTab === 'aspects' && (
          <View style={styles.tabContent}>
            {birthChart.aspects.map((aspect: any, index: number) => (
              <View key={index} style={styles.aspectRow}>
                <Text style={styles.aspectPlanets}>
                  {aspect.planets[0].charAt(0).toUpperCase() + aspect.planets[0].slice(1)} - {aspect.planets[1].charAt(0).toUpperCase() + aspect.planets[1].slice(1)}
                </Text>
                <View style={styles.aspectDetails}>
                  <Text style={[
                    styles.aspectType,
                    aspect.type === 'trine' && styles.trineAspect,
                    aspect.type === 'square' && styles.squareAspect,
                    aspect.type === 'opposition' && styles.oppositionAspect,
                  ]}>
                    {aspect.type.charAt(0).toUpperCase() + aspect.type.slice(1)}
                  </Text>
                  <Text style={styles.aspectOrb}>Orb: {aspect.orb}°</Text>
                </View>
              </View>
            ))}
          </View>
        )}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  button: {
    marginTop: 16,
  },
  chartHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  chartTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  chartSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  chartImageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  chartPlaceholder: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.birthChartBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chartPlaceholderText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: '600',
  },
  tabContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  signRow: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  signIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  signInfo: {
    flex: 1,
  },
  signLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  signValue: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  signDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  overviewText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    marginTop: 16,
  },
  planetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  planetName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  planetDetails: {
    alignItems: 'flex-end',
  },
  planetSign: {
    fontSize: 16,
    color: colors.text,
  },
  planetHouse: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  planetDegree: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  houseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  houseNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  houseSign: {
    fontSize: 16,
    color: colors.text,
  },
  aspectRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  aspectPlanets: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  aspectDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  aspectType: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  trineAspect: {
    color: colors.success,
  },
  squareAspect: {
    color: colors.warning,
  },
  oppositionAspect: {
    color: colors.error,
  },
  aspectOrb: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});