import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  Switch,
  Platform
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Settings, 
  LogOut,
  ChevronRight,
  Bell,
  Moon,
  Globe
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { GradientButton } from '@/components/GradientButton';
import { InputField } from '@/components/InputField';
import { useAuthStore } from '@/store/authStore';
import { useAstrologyStore } from '@/store/astrologyStore';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut, updateUser, updateBirthDetails } = useAuthStore();
  const { generateBirthChart } = useAstrologyStore();
  
  const [birthDate, setBirthDate] = useState(user?.birthDetails?.date || '');
  const [birthTime, setBirthTime] = useState(user?.birthDetails?.time || '');
  const [birthLocation, setBirthLocation] = useState(user?.birthDetails?.location || '');
  
  const [notifications, setNotifications] = useState(user?.preferences?.notifications || false);
  const [darkMode, setDarkMode] = useState(user?.preferences?.darkMode || false);
  
  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Sign Out",
          onPress: () => {
            signOut();
            router.replace('/(auth)');
          },
          style: "destructive"
        }
      ]
    );
  };

  const handleSaveBirthDetails = () => {
    if (!birthDate || !birthTime || !birthLocation) {
      Alert.alert("Missing Information", "Please fill in all birth details");
      return;
    }
    
    // Update user birth details
    updateBirthDetails({
      date: birthDate,
      time: birthTime,
      location: birthLocation
    });
    
    // Generate birth chart with the provided details
    generateBirthChart(birthDate, birthTime, birthLocation);
    
    Alert.alert("Success", "Your birth details have been saved");
  };

  const toggleNotifications = (value: boolean) => {
    setNotifications(value);
    updateUser({
      preferences: {
        notifications: value,
        darkMode: user?.preferences?.darkMode || false,
        language: user?.preferences?.language || "en"
      }
    });
  };

  const toggleDarkMode = (value: boolean) => {
    setDarkMode(value);
    updateUser({
      preferences: {
        notifications: user?.preferences?.notifications || false,
        darkMode: value,
        language: user?.preferences?.language || "en"
      }
    });
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={['#F2E6FF', '#E6ECFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.profileHeader}
      >
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0) || 'U'}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.name || 'User'}</Text>
        <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
        
        {user?.sunSign && (
          <View style={styles.zodiacBadge}>
            <Text style={styles.zodiacText}>{user.sunSign}</Text>
          </View>
        )}
      </LinearGradient>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Birth Details</Text>
        <Text style={styles.sectionSubtitle}>
          Enter your birth information to generate your birth chart
        </Text>
        
        <InputField
          label="Birth Date"
          placeholder="MM/DD/YYYY"
          value={birthDate}
          onChangeText={setBirthDate}
          icon={<Calendar size={20} color={colors.textSecondary} />}
        />
        
        <InputField
          label="Birth Time"
          placeholder="HH:MM AM/PM"
          value={birthTime}
          onChangeText={setBirthTime}
          icon={<Clock size={20} color={colors.textSecondary} />}
        />
        
        <InputField
          label="Birth Location"
          placeholder="City, Country"
          value={birthLocation}
          onChangeText={setBirthLocation}
          icon={<MapPin size={20} color={colors.textSecondary} />}
        />
        
        <GradientButton
          title="Save Birth Details"
          onPress={handleSaveBirthDetails}
          style={styles.saveButton}
          fullWidth
        />
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Bell size={20} color={colors.primary} />
          </View>
          <Text style={styles.settingText}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={toggleNotifications}
            trackColor={{ false: '#D9D9D9', true: colors.primaryLight }}
            thumbColor={notifications ? colors.primary : '#F4F3F4'}
            ios_backgroundColor="#D9D9D9"
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Moon size={20} color={colors.primary} />
          </View>
          <Text style={styles.settingText}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#D9D9D9', true: colors.primaryLight }}
            thumbColor={darkMode ? colors.primary : '#F4F3F4'}
            ios_backgroundColor="#D9D9D9"
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Globe size={20} color={colors.primary} />
          </View>
          <Text style={styles.settingText}>Language</Text>
          <TouchableOpacity style={styles.settingAction}>
            <Text style={styles.settingActionText}>English</Text>
            <ChevronRight size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.signOutButton}
        onPress={handleSignOut}
      >
        <LogOut size={20} color={colors.error} />
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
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
  profileHeader: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  zodiacBadge: {
    backgroundColor: 'rgba(138, 86, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  zodiacText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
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
    color: colors.text,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  saveButton: {
    marginTop: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(138, 86, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  settingAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingActionText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginRight: 4,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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
  signOutText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.error,
    marginLeft: 8,
  },
});