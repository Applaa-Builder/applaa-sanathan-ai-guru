import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, elementColors, qualityColors } from '@/constants/colors';
import { zodiacSigns, ZodiacSign } from '@/constants/zodiacSigns';
import { ZodiacSignCard } from '@/components/ZodiacSignCard';
import { GradientButton } from '@/components/GradientButton';
import { useAstrologyStore } from '@/store/astrologyStore';

export default function ZodiacSignScreen() {
  const { sign } = useLocalSearchParams();
  const router = useRouter();
  const { setUserZodiacSign } = useAstrologyStore();
  
  const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(null);
  const [allSigns, setAllSigns] = useState<boolean>(sign === 'all');

  useEffect(() => {
    if (sign !== 'all') {
      const foundSign = zodiacSigns.find(
        s => s.name.toLowerCase() === sign.toString().toLowerCase()
      );
      
      if (foundSign) {
        setSelectedSign(foundSign);
      }
    }
  }, [sign]);

  const handleSignSelect = (sign: ZodiacSign) => {
    setSelectedSign(sign);
    setAllSigns(false);
  };

  const handleSetAsMySign = () => {
    if (selectedSign) {
      setUserZodiacSign(selectedSign.name);
      router.back();
    }
  };

  if (allSigns) {
    return (
      <>
        <Stack.Screen options={{ title: "Zodiac Signs" }} />
        <ScrollView 
          style={styles.container}
          contentContainerStyle={styles.allSignsContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Select Your Zodiac Sign</Text>
          <Text style={styles.subtitle}>Tap on a sign to learn more</Text>
          
          <View style={styles.signsGrid}>
            {zodiacSigns.map((sign) => (
              <ZodiacSignCard
                key={sign.name}
                sign={sign}
                onPress={handleSignSelect}
              />
            ))}
          </View>
        </ScrollView>
      </>
    );
  }

  if (!selectedSign) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Sign not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: selectedSign.name }} />
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[selectedSign.color + '30', '#FFFFFF']}
          style={styles.header}
        >
          <View style={[styles.symbolContainer, { backgroundColor: selectedSign.color + '40' }]}>
            <Text style={styles.symbol}>{selectedSign.symbol}</Text>
          </View>
          <Text style={styles.name}>{selectedSign.name}</Text>
          <Text style={styles.dates}>{selectedSign.dates}</Text>
          
          <View style={styles.tagsContainer}>
            <View style={[styles.tag, { backgroundColor: elementColors[selectedSign.element] + '30' }]}>
              <Text style={styles.tagText}>{selectedSign.element} element</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: qualityColors[selectedSign.quality] + '30' }]}>
              <Text style={styles.tagText}>{selectedSign.quality} quality</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: selectedSign.color + '30' }]}>
              <Text style={styles.tagText}>{selectedSign.ruler} ruled</Text>
            </View>
          </View>
        </LinearGradient>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About {selectedSign.name}</Text>
          <Text style={styles.description}>{selectedSign.description}</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Traits</Text>
          <View style={styles.traitsList}>
            {selectedSign.traits.map((trait, index) => (
              <View key={index} style={styles.traitItem}>
                <View style={[styles.traitBullet, { backgroundColor: selectedSign.color }]} />
                <Text style={styles.traitText}>{trait}</Text>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Compatibility</Text>
          <Text style={styles.compatibilityText}>
            {selectedSign.name} is most compatible with {selectedSign.compatibility.join(', ')}.
          </Text>
        </View>
        
        <GradientButton
          title={`Set ${selectedSign.name} as My Sign`}
          onPress={handleSetAsMySign}
          gradientColors={[selectedSign.color, selectedSign.color + 'CC']}
          style={styles.button}
          fullWidth
        />
        
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setAllSigns(true)}
        >
          <Text style={styles.backButtonText}>View All Signs</Text>
        </TouchableOpacity>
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
  allSignsContainer: {
    padding: 16,
    paddingBottom: 32,
    alignItems: 'center',
  },
  signsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 16,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 18,
    color: colors.error,
    textAlign: 'center',
    marginTop: 24,
  },
  header: {
    borderRadius: 16,
    padding: 24,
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
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  tag: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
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
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  traitsList: {
    marginTop: 8,
  },
  traitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  traitBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  traitText: {
    fontSize: 16,
    color: colors.text,
  },
  compatibilityText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  button: {
    marginBottom: 16,
  },
  backButton: {
    alignItems: 'center',
    padding: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
});