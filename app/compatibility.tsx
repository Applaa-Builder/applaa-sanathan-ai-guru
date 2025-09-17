import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { Stack } from 'expo-router';
import { colors } from '@/constants/colors';
import { zodiacSigns } from '@/constants/zodiacSigns';
import { GradientButton } from '@/components/GradientButton';
import { Heart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function CompatibilityScreen() {
  const [firstSign, setFirstSign] = useState('');
  const [secondSign, setSecondSign] = useState('');
  const [result, setResult] = useState<any>(null);
  const [selectingFirst, setSelectingFirst] = useState(true);

  const handleSignSelect = (sign: string) => {
    if (selectingFirst) {
      setFirstSign(sign);
      setSelectingFirst(false);
    } else {
      setSecondSign(sign);
    }
  };

  const calculateCompatibility = () => {
    // In a real app, this would use a more sophisticated algorithm
    // Here we're using a simple mock calculation
    
    const sign1 = zodiacSigns.find(s => s.name === firstSign);
    const sign2 = zodiacSigns.find(s => s.name === secondSign);
    
    if (!sign1 || !sign2) return;
    
    const isCompatible = sign1.compatibility.includes(secondSign);
    const sameElement = sign1.element === sign2.element;
    const complementaryElements = 
      (sign1.element === 'fire' && sign2.element === 'air') ||
      (sign1.element === 'air' && sign2.element === 'fire') ||
      (sign1.element === 'earth' && sign2.element === 'water') ||
      (sign1.element === 'water' && sign2.element === 'earth');
    
    let score = 0;
    let description = '';
    
    if (isCompatible) {
      score += 40;
    }
    
    if (sameElement) {
      score += 30;
      description += `Both ${firstSign} and ${secondSign} share the ${sign1.element} element, creating a natural understanding between you. `;
    } else if (complementaryElements) {
      score += 25;
      description += `${firstSign}'s ${sign1.element} element complements ${secondSign}'s ${sign2.element} element, creating a balanced dynamic. `;
    } else {
      score += 10;
      description += `${firstSign}'s ${sign1.element} element and ${secondSign}'s ${sign2.element} element can create challenges, but also opportunities for growth. `;
    }
    
    // Quality compatibility
    if (sign1.quality === sign2.quality) {
      score += 20;
      description += `You both share a ${sign1.quality} quality, giving you similar approaches to life. `;
    } else {
      score += 15;
      description += `${firstSign}'s ${sign1.quality} quality and ${secondSign}'s ${sign2.quality} quality offer different perspectives. `;
    }
    
    // Add some randomness for fun
    score += Math.floor(Math.random() * 10);
    
    // Cap at 100
    score = Math.min(score, 100);
    
    let compatibility = '';
    if (score >= 80) {
      compatibility = 'Excellent Match';
      description += 'Overall, you have a naturally harmonious connection with strong potential for a lasting relationship.';
    } else if (score >= 60) {
      compatibility = 'Good Match';
      description += 'You have a positive connection with good potential, though some effort may be needed in certain areas.';
    } else if (score >= 40) {
      compatibility = 'Average Match';
      description += 'Your connection has both strengths and challenges. With communication and understanding, you can build a strong relationship.';
    } else {
      compatibility = 'Challenging Match';
      description += 'Your connection may face more challenges, but these can lead to significant growth if both partners are committed.';
    }
    
    setResult({
      score,
      compatibility,
      description
    });
  };

  const resetSelection = () => {
    setFirstSign('');
    setSecondSign('');
    setResult(null);
    setSelectingFirst(true);
  };

  return (
    <>
      <Stack.Screen options={{ title: "Compatibility" }} />
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Love Compatibility</Text>
          <Text style={styles.subtitle}>
            Discover how your zodiac sign connects with others
          </Text>
        </View>
        
        <View style={styles.selectionContainer}>
          <View style={styles.signSelection}>
            <Text style={styles.selectionLabel}>
              {selectingFirst ? 'Select Your Sign' : 'Select Partner Sign'}
            </Text>
            <View style={styles.selectedSigns}>
              <TouchableOpacity 
                style={[
                  styles.selectedSign, 
                  firstSign ? styles.signSelected : styles.signNotSelected,
                  selectingFirst && styles.signSelecting
                ]}
                onPress={() => setSelectingFirst(true)}
                disabled={!firstSign}
              >
                <Text style={styles.selectedSignText}>
                  {firstSign || 'Your Sign'}
                </Text>
              </TouchableOpacity>
              
              <View style={styles.heartContainer}>
                <Heart size={24} color={colors.primary} fill={firstSign && secondSign ? colors.primary : 'transparent'} />
              </View>
              
              <TouchableOpacity 
                style={[
                  styles.selectedSign, 
                  secondSign ? styles.signSelected : styles.signNotSelected,
                  !selectingFirst && styles.signSelecting
                ]}
                onPress={() => setSelectingFirst(false)}
                disabled={!secondSign && selectingFirst}
              >
                <Text style={styles.selectedSignText}>
                  {secondSign || 'Partner Sign'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.zodiacGrid}>
            {zodiacSigns.map((sign) => (
              <TouchableOpacity
                key={sign.name}
                style={[
                  styles.zodiacItem,
                  { backgroundColor: sign.color + '20' },
                  (firstSign === sign.name || secondSign === sign.name) && styles.zodiacItemSelected
                ]}
                onPress={() => handleSignSelect(sign.name)}
              >
                <Text style={styles.zodiacSymbol}>{sign.symbol}</Text>
                <Text style={styles.zodiacName}>{sign.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {firstSign && secondSign && !result && (
            <GradientButton
              title="Calculate Compatibility"
              onPress={calculateCompatibility}
              style={styles.calculateButton}
              fullWidth
            />
          )}
        </View>
        
        {result && (
          <LinearGradient
            colors={['#FFE6F2', '#F2E6FF']}
            style={styles.resultContainer}
          >
            <Text style={styles.resultTitle}>Compatibility Result</Text>
            
            <View style={styles.resultPair}>
              <Text style={styles.resultSign}>{firstSign}</Text>
              <Heart size={24} color={colors.primary} fill={colors.primary} />
              <Text style={styles.resultSign}>{secondSign}</Text>
            </View>
            
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreLabel}>{result.compatibility}</Text>
              <View style={styles.scoreBar}>
                <View 
                  style={[
                    styles.scoreProgress, 
                    { width: `${result.score}%` },
                    result.score >= 80 ? styles.excellentScore :
                    result.score >= 60 ? styles.goodScore :
                    result.score >= 40 ? styles.averageScore :
                    styles.challengingScore
                  ]} 
                />
              </View>
              <Text style={styles.scoreValue}>{result.score}%</Text>
            </View>
            
            <Text style={styles.resultDescription}>{result.description}</Text>
            
            <GradientButton
              title="Try Another Pair"
              onPress={resetSelection}
              style={styles.resetButton}
            />
          </LinearGradient>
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
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  selectionContainer: {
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
  signSelection: {
    marginBottom: 16,
  },
  selectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  selectedSigns: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  selectedSign: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    minWidth: 100,
    alignItems: 'center',
  },
  signNotSelected: {
    backgroundColor: colors.border,
  },
  signSelected: {
    backgroundColor: colors.primaryLight,
  },
  signSelecting: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  selectedSignText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  heartContainer: {
    marginHorizontal: 16,
  },
  zodiacGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  zodiacItem: {
    width: '23%',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  zodiacItemSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  zodiacSymbol: {
    fontSize: 20,
    marginBottom: 4,
  },
  zodiacName: {
    fontSize: 12,
    color: colors.text,
  },
  calculateButton: {
    marginTop: 16,
  },
  resultContainer: {
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  resultPair: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  resultSign: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 12,
  },
  scoreContainer: {
    marginBottom: 24,
  },
  scoreLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  scoreBar: {
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    marginBottom: 8,
    overflow: 'hidden',
  },
  scoreProgress: {
    height: '100%',
    borderRadius: 6,
  },
  excellentScore: {
    backgroundColor: '#4CAF50',
  },
  goodScore: {
    backgroundColor: '#8BC34A',
  },
  averageScore: {
    backgroundColor: '#FFC107',
  },
  challengingScore: {
    backgroundColor: '#FF5722',
  },
  scoreValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  resultDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    marginBottom: 24,
  },
  resetButton: {
    alignSelf: 'center',
  },
});