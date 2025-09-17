import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image
} from 'react-native';
import { useRouter } from 'expo-router';
import { Star, Sparkles, Compass, Moon, Heart } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { FeatureCard } from '@/components/FeatureCard';

export default function ReadingsScreen() {
  const router = useRouter();

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>📜 Vedic Readings</Text>
        <Text style={styles.subtitle}>Explore divine insights and ancient wisdom</Text>
      </View>
      
      <FeatureCard
        title="AI Guru Guidance"
        subtitle="Instant spiritual wisdom"
        backgroundColor={colors.tarotBg}
        icon={<Star size={28} color={colors.primary} />}
        onPress={() => router.push('/ai-chat')}
      />
      
      <FeatureCard
        title="Ank Jyotish (Numerology)"
        subtitle="Unlock the divine power of numbers"
        backgroundColor={colors.numerologyBg}
        icon={<Sparkles size={28} color={colors.gold} />}
        onPress={() => router.push('/numerology')}
      />
      
      <FeatureCard
        title="Guna Milan (Compatibility)"
        subtitle="Find your divine soul match"
        backgroundColor={colors.compatibilityBg}
        icon={<Heart size={28} color={colors.lotus} />}
        onPress={() => router.push('/compatibility')}
      />
      
      <FeatureCard
        title="Kundali Analysis"
        subtitle="Deep dive into your cosmic blueprint"
        backgroundColor={colors.birthChartBg}
        icon={<Compass size={28} color={colors.secondary} />}
        onPress={() => router.push('/birthchart')}
      />
      
      <FeatureCard
        title="Chandra Darshan"
        subtitle="Lunar wisdom and sacred timing"
        backgroundColor={colors.moonPhasesBg}
        icon={<Moon size={28} color={colors.accent} />}
        onPress={() => router.push('/moon-phases')}
      />
      
      <Text style={styles.sectionTitle}>📜 Saved Divine Guidance</Text>
      
      <View style={styles.savedReadingsContainer}>
        <Text style={styles.emptyText}>
          🙏 Your spiritual journey begins here. Start exploring to save divine insights.
        </Text>
      </View>
    </ScrollView>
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 24,
    marginBottom: 16,
  },
  savedReadingsContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});