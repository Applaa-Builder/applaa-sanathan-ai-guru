import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/constants/colors';
import { DailyHoroscope } from '@/constants/dailyHoroscopes';
import { GradientButton } from './GradientButton';

interface HoroscopeCardProps {
  horoscope: DailyHoroscope;
  onReadMore: () => void;
  showFullContent?: boolean;
}

export const HoroscopeCard: React.FC<HoroscopeCardProps> = ({
  horoscope,
  onReadMore,
  showFullContent = false
}) => {
  const truncatedContent = horoscope.content.length > 100 && !showFullContent
    ? horoscope.content.substring(0, 100) + '...'
    : horoscope.content;

  return (
    <LinearGradient
      colors={['#E6ECFF', '#F2E6FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Daily Horoscope</Text>
        <Text style={styles.date}>{horoscope.date}</Text>
      </View>
      
      <Text style={styles.content}>{truncatedContent}</Text>
      
      {!showFullContent && (
        <GradientButton
          title="Read Now"
          onPress={onReadMore}
          style={styles.button}
        />
      )}
      
      {showFullContent && (
        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Mood</Text>
            <Text style={styles.detailValue}>{horoscope.mood}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Lucky Number</Text>
            <Text style={styles.detailValue}>{horoscope.lucky_number}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Lucky Time</Text>
            <Text style={styles.detailValue}>{horoscope.lucky_time}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Compatibility</Text>
            <Text style={styles.detailValue}>{horoscope.compatibility}</Text>
          </View>
        </View>
      )}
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
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    alignSelf: 'center',
  },
  detailsContainer: {
    marginTop: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 12,
    padding: 16,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  }
});