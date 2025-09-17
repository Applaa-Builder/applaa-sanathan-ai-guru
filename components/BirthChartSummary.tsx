import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/constants/colors';
import { GradientButton } from './GradientButton';
import { Sun, Moon, ArrowUp } from 'lucide-react-native';

interface BirthChartSummaryProps {
  sunSign: string;
  moonSign: string;
  ascendant: string;
  onViewFullChart: () => void;
}

export const BirthChartSummary: React.FC<BirthChartSummaryProps> = ({
  sunSign,
  moonSign,
  ascendant,
  onViewFullChart
}) => {
  return (
    <LinearGradient
      colors={['#FFF2E6', '#FFE6E6']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.title}>Your Birth Chart</Text>
      
      <View style={styles.signContainer}>
        <View style={styles.signItem}>
          <View style={styles.iconContainer}>
            <Sun size={24} color={colors.secondary} />
          </View>
          <Text style={styles.signLabel}>Sun Sign</Text>
          <Text style={styles.signValue}>{sunSign}</Text>
        </View>
        
        <View style={styles.signItem}>
          <View style={styles.iconContainer}>
            <Moon size={24} color={colors.primaryDark} />
          </View>
          <Text style={styles.signLabel}>Moon Sign</Text>
          <Text style={styles.signValue}>{moonSign}</Text>
        </View>
        
        <View style={styles.signItem}>
          <View style={styles.iconContainer}>
            <ArrowUp size={24} color={colors.secondary} />
          </View>
          <Text style={styles.signLabel}>Rising Sign</Text>
          <Text style={styles.signValue}>{ascendant}</Text>
        </View>
      </View>
      
      <Text style={styles.description}>
        A quick look at your cosmic blueprint. Discover the celestial influences 
        that shape your personality, relationships, and life path.
      </Text>
      
      <View style={styles.tagsContainer}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Fire Sign</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Fixed Quality</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Sun Ruled</Text>
        </View>
      </View>
      
      <GradientButton
        title="View Full Chart"
        onPress={onViewFullChart}
        style={styles.button}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
    textAlign: 'center',
  },
  signContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  signItem: {
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  signLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  signValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(255, 159, 86, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '500',
  },
  button: {
    alignSelf: 'center',
  }
});