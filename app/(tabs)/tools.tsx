import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  Eye, 
  Moon, 
  Flower2, 
  Compass, 
  Sparkles, 
  Hexagon,
  Hand
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { FeatureCard } from '@/components/FeatureCard';

export default function ToolsScreen() {
  const router = useRouter();

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>🕉️ Sacred Tools</Text>
        <Text style={styles.subtitle}>Explore ancient Vedic wisdom and divine instruments</Text>
      </View>
      
      <FeatureCard
        title="Kundali (Birth Chart)"
        subtitle="Map your divine cosmic blueprint"
        backgroundColor={colors.birthChartBg}
        icon={<Compass size={28} color={colors.primary} />}
        onPress={() => router.push('/birthchart')}
      />
      
      <FeatureCard
        title="Chandra Kala (Moon Phases)"
        subtitle="Lunar wisdom and sacred timing"
        backgroundColor={colors.moonPhasesBg}
        icon={<Moon size={28} color={colors.accent} />}
        onPress={() => router.push('/moon-phases')}
      />
      
      <FeatureCard
        title="Cosmic Weather"
        subtitle="Current planetary influences"
        backgroundColor={colors.chineseZodiacBg}
        icon={<Sparkles size={28} color={colors.primary} />}
        onPress={() => router.push('/cosmic-weather')}
      />
      
      <FeatureCard
        title="Panchang"
        subtitle="Sacred Vedic calendar"
        backgroundColor={colors.vedicAstrologyBg}
        icon={<Eye size={28} color={colors.secondary} />}
        onPress={() => router.push('/panchang')}
      />
      
      <FeatureCard
        title="Hasta Rekha (Palmistry)"
        subtitle="Read the divine lines of destiny"
        backgroundColor={colors.palmistryBg}
        icon={<Hand size={28} color={colors.lotus} />}
        onPress={() => router.push('/palmistry')}
      />
      
      <FeatureCard
        title="Yantra Meditation"
        subtitle="Sacred geometric patterns"
        backgroundColor={colors.runesBg}
        icon={<Hexagon size={28} color={colors.accent} />}
        onPress={() => router.push('/yantra')}
      />
      
      <FeatureCard
        title="Ratna (Gemstones)"
        subtitle="Sacred healing stone properties"
        backgroundColor={colors.crystalsBg}
        icon={<Sparkles size={28} color={colors.gold} />}
        onPress={() => router.push('/gemstones')}
      />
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
});