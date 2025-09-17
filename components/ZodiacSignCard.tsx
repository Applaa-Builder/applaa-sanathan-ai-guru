import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '@/constants/colors';
import { ZodiacSign } from '@/constants/zodiacSigns';

interface ZodiacSignCardProps {
  sign: ZodiacSign;
  onPress: (sign: ZodiacSign) => void;
  isSelected?: boolean;
}

export const ZodiacSignCard: React.FC<ZodiacSignCardProps> = ({
  sign,
  onPress,
  isSelected = false
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: sign.color + '20' }, // Add transparency to the color
        isSelected && styles.selectedCard
      ]}
      onPress={() => onPress(sign)}
      activeOpacity={0.7}
    >
      <View style={[styles.symbolContainer, { backgroundColor: sign.color + '40' }]}>
        <Text style={styles.symbol}>{sign.symbol}</Text>
      </View>
      <Text style={styles.name}>{sign.name}</Text>
      <Text style={styles.dates}>{sign.dates}</Text>
      <View style={styles.tagContainer}>
        <View style={[styles.tag, { backgroundColor: sign.color + '30' }]}>
          <Text style={styles.tagText}>{sign.element} element</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    margin: 8,
    width: 160,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  symbolContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  symbol: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  dates: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  tag: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 4,
  },
  tagText: {
    fontSize: 12,
    color: colors.text,
  }
});